'use client';

import type { ReactNode } from 'react';
import { WagmiProvider, type State } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { wagmiConfig } from '@/config/walletconnect';

// Setup queryClient
const queryClient = new QueryClient();

export function Providers({
  children,
  initialState,
}: {
  children: ReactNode;
  initialState?: State;
}) {
  return (
    <WagmiProvider config={wagmiConfig} initialState={initialState}>
      <QueryClientProvider client={queryClient}>
        <FirebaseClientProvider>{children}</FirebaseClientProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
