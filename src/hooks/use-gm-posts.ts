
'use client';

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collectionGroup, query, orderBy, limit } from 'firebase/firestore';
import type { Timestamp } from 'firebase/firestore';

interface GmPost {
  id: string;
  walletAddress: string;
  content: string;
  createdAt: Timestamp;
}

export function useGmPosts(postLimit = 20) {
  const firestore = useFirestore();

  const postsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(
            collectionGroup(firestore, 'gm_posts'),
            orderBy('createdAt', 'desc'),
            limit(postLimit)
          )
        : null,
    [firestore, postLimit]
  );

  const { data, isLoading, error } = useCollection<GmPost>(postsQuery);

  return { posts: data, isLoading, error };
}
