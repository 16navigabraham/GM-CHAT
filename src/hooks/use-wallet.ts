
'use client';

import { useEffect, useState, useCallback } from 'react';
import { useWeb3Modal } from '@web3modal/wagmi/react';
import { useAccount, useDisconnect, useBalance } from 'wagmi';
import {
  useFirestore,
  useDoc,
  useUser,
  useCollection,
} from '@/firebase';
import {
  doc,
  serverTimestamp,
  collection,
  addDoc,
  Timestamp,
  query,
  where,
  limit,
  orderBy,
  runTransaction,
} from 'firebase/firestore';
import { setDocumentNonBlocking, addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { useAuth } from '@/firebase/provider';
import { useMemoizedFirebase } from '@/hooks/use-memoized-firebase';
import { isSameDay, subDays } from 'date-fns';

interface GmPost {
  id: string;
  walletAddress: string;
  content: string;
  createdAt: Timestamp;
}

export function useWallet() {
  const { open } = useWeb3Modal();
  const { address, isConnected, chain } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const [isGmLoading, setIsGmLoading] = useState(false);

  const userRef = useMemoizedFirebase(
    () => (firestore && user ? doc(firestore, 'users', user.uid) : null),
    [firestore, user]
  );
  const { data: userDoc } = useDoc(userRef);

  const gmPostsRef = useMemoizedFirebase(
    () =>
      firestore && user ? collection(firestore, 'users', user.uid, 'gm_posts') : null,
    [firestore, user]
  );

  const lastGmPostQuery = useMemoizedFirebase(
    () =>
      gmPostsRef
        ? query(gmPostsRef, orderBy('createdAt', 'desc'), limit(1))
        : null,
    [gmPostsRef]
  );

  const { data: lastGmPost } = useCollection<GmPost>(lastGmPostQuery);

  const hasPostedToday =
    lastGmPost?.[0]?.createdAt &&
    new Date().getTime() - lastGmPost[0].createdAt.toDate().getTime() <
      24 * 60 * 60 * 1000;

  useEffect(() => {
    if (auth && isConnected && address && !user && !isUserLoading) {
      initiateAnonymousSignIn(auth);
    }
  }, [isConnected, address, user, isUserLoading, auth]);

  useEffect(() => {
    if (firestore && user && address && !userDoc) {
      setDocumentNonBlocking(
        doc(firestore, 'users', user.uid),
        {
          walletAddress: address,
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );
    }
  }, [user, address, userDoc, firestore]);

  const postGm = useCallback(async () => {
    if (!firestore || !user || !address || !gmPostsRef) {
      throw new Error('User not connected or authenticated');
    }
    if (hasPostedToday) {
      throw new Error('You have already posted GM today.');
    }
    setIsGmLoading(true);
    try {
      const newPostRef = doc(gmPostsRef);
      const streakRef = doc(firestore, 'users', user.uid, 'streaks', 'current');
      const now = new Date();

      await runTransaction(firestore, async (transaction) => {
        const streakDoc = await transaction.get(streakRef);
        
        let currentStreak = 1;
        let longestStreak = 1;
        
        if (streakDoc.exists()) {
          const streakData = streakDoc.data();
          const lastPostDate = streakData.lastPostDate.toDate();
          
          if (isSameDay(lastPostDate, subDays(now, 1))) {
            // Consecutive day
            currentStreak = streakData.currentStreak + 1;
          } else if (!isSameDay(lastPostDate, now)) {
            // Not a consecutive day, reset streak
            currentStreak = 1;
          } else {
            // Already posted today, but hasPostedToday check should prevent this
            currentStreak = streakData.currentStreak;
          }
          
          longestStreak = Math.max(streakData.longestStreak, currentStreak);
        }

        transaction.set(newPostRef, {
          walletAddress: address,
          content: 'GM',
          createdAt: serverTimestamp(),
        });
        
        transaction.set(streakRef, {
          userId: user.uid,
          currentStreak,
          longestStreak,
          lastPostDate: Timestamp.fromDate(now),
        }, { merge: true });
      });

    } catch (error) {
      console.error('Error posting GM:', error);
      throw error;
    } finally {
      setIsGmLoading(false);
    }
  }, [user, address, gmPostsRef, hasPostedToday, firestore]);

  const truncatedAddress = address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : undefined;

  return {
    open,
    address,
    isConnected,
    chain,
    disconnect,
    truncatedAddress,
    balance,
    postGm,
    hasPostedToday,
    isGmLoading,
  };
}
