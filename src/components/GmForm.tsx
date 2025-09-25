
'use client';

import { useWallet } from '@/hooks/use-wallet';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { useToast } from '@/hooks/use-toast';

export function GmForm() {
  const { postGm, hasPostedToday, isGmLoading } = useWallet();
  const { toast } = useToast();

  const handleGmSubmit = async () => {
    try {
      await postGm();
      toast({
        title: 'GM!',
        description: "You've said GM for the day.",
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: error.message || 'Could not post GM.',
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Say GM</CardTitle>
        <CardDescription>
          Say Good Morning to the world. You can post once every 24 hours.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          onClick={handleGmSubmit}
          disabled={hasPostedToday || isGmLoading}
          className="w-full"
        >
          {isGmLoading
            ? 'Posting...'
            : hasPostedToday
              ? "You've already said GM today"
              : 'GM!'}
        </Button>
      </CardContent>
    </Card>
  );
}
