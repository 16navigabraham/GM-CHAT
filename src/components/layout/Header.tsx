import Link from 'next/link';
import { Container } from './Container';
import { APP_NAME } from '@/lib/constants';
import { ConnectWalletButton } from '../ConnectWalletButton';
import { Wallet } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container className="flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Wallet className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              {APP_NAME}
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <ConnectWalletButton />
        </div>
      </Container>
    </header>
  );
}
