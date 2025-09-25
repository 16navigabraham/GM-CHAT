'use client';

import { useEffect } from 'react';
import { useWeb3Modal } from '@web3modal/wagmi/react';
import { useAccount, useDisconnect, useBalance } from 'wagmi';
import { useFirestore, useDoc, useUser } from '@/firebase';
import { doc, serverTimestamp } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { useAuth } from '@/firebase/provider';
import { useMemoizedFirebase } from '@/hooks/use-memoized-firebase';

export function useWallet() {
  const { open } = useWeb3Modal();
  const { address, isConnected, chain } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const userRef = useMemoizedFirebase(
    () => (user && address ? doc(firestore, 'users', address) : null),
    [firestore, user, address]
  );
  const { data: userDoc } = useDoc(userRef);

  useEffect(() => {
    if (isConnected && address && !user && !isUserLoading) {
      initiateAnonymousSignIn(auth);
    }
  }, [isConnected, address, user, isUserLoading, auth]);

  useEffect(() => {
    if (user && address && userDoc === null) {
      setDocumentNonBlocking(doc(firestore, 'users', address), {
        walletAddress: address,
        createdAt: serverTimestamp(),
      }, { merge: true });
    }
  }, [user, address, userDoc, firestore]);

  const truncatedAddress = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : undefined;

  return {
    open,
    address,
    isConnected,
    chain,
    disconnect,
    truncatedAddress,
    balance,
  };
}
