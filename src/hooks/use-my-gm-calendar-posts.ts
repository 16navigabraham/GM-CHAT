
'use client';

import { useFirestore, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { Timestamp } from 'firebase/firestore';

interface GmPost {
  id: string;
  walletAddress: string;
  content: string;
  createdAt: Timestamp;
}

export function useMyGmCalendarPosts(walletAddress: string | undefined) {
  const firestore = useFirestore();
  const { user } = useUser();

  const myPostsQuery = useMemoFirebase(
    () =>
      firestore && user && walletAddress
        ? query(
            collection(firestore, 'users', user.uid, 'gm_posts'),
            orderBy('createdAt', 'desc')
          )
        : null,
    [firestore, user, walletAddress]
  );

  const { data, isLoading, error } = useCollection<GmPost>(myPostsQuery);

  return { posts: data, isLoading, error };
}
