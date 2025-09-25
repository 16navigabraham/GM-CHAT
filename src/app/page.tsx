
'use client';

import { ConnectWalletButton } from '@/components/ConnectWalletButton';
import { APP_DESCRIPTION, APP_NAME } from '@/lib/constants';
import { useWallet } from '@/hooks/use-wallet';
import { GmForm } from '@/components/GmForm';
import { GmFeed } from '@/components/GmFeed';
import { MyGmHistory } from '@/components/MyGmHistory';
import { MyStreak } from '@/components/MyStreak';
import { MyGmCalendar } from '@/components/MyGmCalendar';

export default function Home() {
  const { isConnected } = useWallet();

  return (
    <div className="container relative flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center py-10 text-center">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
          {APP_NAME}
        </h1>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-6">
          {APP_DESCRIPTION}
        </p>
      </div>
      <div className="mt-8">
        {isConnected ? (
          <div className="flex flex-col gap-8 w-full max-w-md">
            <GmForm />
            <MyStreak />
            <MyGmCalendar />
            <MyGmHistory />
            <GmFeed />
          </div>
        ) : (
          <ConnectWalletButton />
        )}
      </div>
      <div
        className="absolute inset-0 -z-10 h-full w-full bg-background 
        bg-[radial-gradient(hsl(var(--primary)/0.1)_1px,transparent_1px)] 
        [background-size:16px_16px]"
      ></div>
    </div>
  );
}
