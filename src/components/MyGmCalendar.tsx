
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { useMyGmCalendarPosts } from '@/hooks/use-my-gm-calendar-posts';
import { Skeleton } from './ui/skeleton';
import { useWallet } from '@/hooks/use-wallet';

export function MyGmCalendar() {
  const { address } = useWallet();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { posts, isLoading } = useMyGmCalendarPosts(address);

  const postedDays = posts ? posts.map((post) => post.createdAt.toDate()) : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>My GM Calendar</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        {isLoading && (
          <div className="flex flex-col space-y-2">
             <Skeleton className="h-6 w-48 mb-4" />
             <Skeleton className="h-60 w-72" />
          </div>
        )}
        {!isLoading && (
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md"
            modifiers={{
              posted: postedDays,
            }}
            modifiersStyles={{
              posted: {
                color: 'hsl(var(--primary-foreground))',
                backgroundColor: 'hsl(var(--primary))',
              },
            }}
          />
        )}
      </CardContent>
    </Card>
  );
}
