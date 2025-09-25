
'use client';

import { useFirestore, useDoc, useUser, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { Timestamp } from 'firebase/firestore';

interface Streak {
  id: string;
  currentStreak: number;
  longestStreak: number;
  lastPostDate: Timestamp;
}

export function useMyStreak() {
  const firestore = useFirestore();
  const { user } = useUser();

  const streakRef = useMemoFirebase(
    () =>
      firestore && user
        ? doc(firestore, 'users', user.uid, 'streaks', 'current')
        : null,
    [firestore, user]
  );

  const { data, isLoading, error } = useDoc<Streak>(streakRef);

  return { streak: data, isLoading, error };
}
