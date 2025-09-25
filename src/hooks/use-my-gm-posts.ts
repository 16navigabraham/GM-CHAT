
'use client';

import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import type { Timestamp } from 'firebase/firestore';

interface GmPost {
  id: string;
  walletAddress: string;
  content: string;
  createdAt: Timestamp;
}

export function useMyGmPosts(walletAddress: string | undefined, postLimit = 5) {
  const firestore = useFirestore();
  const { user } = useUser();

  const myPostsQuery = useMemoFirebase(
    () =>
      firestore && user && walletAddress
        ? query(
            collection(firestore, 'users', user.uid, 'gm_posts'),
            orderBy('createdAt', 'desc'),
            limit(postLimit)
          )
        : null,
    [firestore, user, walletAddress, postLimit]
  );

  const { data, isLoading, error } = useCollection<GmPost>(myPostsQuery);

  return { posts: data, isLoading, error };
}
