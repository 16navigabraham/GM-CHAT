
'use client';

import { useMyStreak } from '@/hooks/use-my-streak';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from './ui/skeleton';
import { Flame, Star } from 'lucide-react';

export function MyStreak() {
  const { streak, isLoading } = useMyStreak();

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Streak</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex justify-around">
            <div className="flex items-center gap-2">
              <Skeleton className="h-6 w-6 rounded-full" />
              <Skeleton className="h-6 w-16" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-6 w-6 rounded-full" />
              <Skeleton className="h-6 w-16" />
            </div>
          </div>
        )}
        {!isLoading && (
          <div className="flex justify-around">
            <div className="flex items-center gap-2 text-lg font-bold">
              <Flame className="h-6 w-6 text-orange-500" />
              <span>{streak?.currentStreak ?? 0}</span>
              <span className="text-sm font-normal text-muted-foreground">Current</span>
            </div>
            <div className="flex items-center gap-2 text-lg font-bold">
              <Star className="h-6 w-6 text-yellow-500" />
              <span>{streak?.longestStreak ?? 0}</span>
              <span className="text-sm font-normal text-muted-foreground">Longest</span>
            </div>
          </div>
        )}
        {!isLoading && !streak && (
            <p className="text-sm text-muted-foreground text-center mt-2">Post your first GM to start a streak!</p>
        )}
      </CardContent>
    </Card>
  );
}
