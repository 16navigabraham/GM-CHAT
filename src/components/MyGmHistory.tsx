
'use client';

import { useMyGmPosts } from '@/hooks/use-my-gm-posts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { Skeleton } from './ui/skeleton';
import { useWallet } from '@/hooks/use-wallet';

export function MyGmHistory() {
  const { address } = useWallet();
  const { posts, isLoading } = useMyGmPosts(address);

  return (
    <Card>
      <CardHeader>
        <CardTitle>My GM History</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            </div>
          </div>
        )}
        {!isLoading && posts && posts.length > 0 ? (
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="flex items-start space-x-4">
                <Avatar>
                  <AvatarFallback>{post.walletAddress.slice(2, 4)}</AvatarFallback>
                </Avatar>
                <div className='text-left'>
                  <p className="text-sm font-medium leading-none">
                    You said GM
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {post.createdAt
                      ? formatDistanceToNow(post.createdAt.toDate(), { addSuffix: true })
                      : 'just now'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !isLoading && <p className="text-sm text-muted-foreground">You haven't said GM yet.</p>
        )}
      </CardContent>
    </Card>
  );
}
