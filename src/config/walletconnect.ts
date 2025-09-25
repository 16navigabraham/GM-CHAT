import { createWeb3Modal } from '@web3modal/wagmi/react';
import { defaultWagmiConfig } from '@web3modal/wagmi/react/config';

import { wagmiChains, metadata } from '@/lib/constants';

// 1. Get projectId from https://cloud.walletconnect.com
const projectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'YOUR_PROJECT_ID';

if (!projectId || projectId === 'YOUR_PROJECT_ID') {
  console.warn(
    'You need to provide a NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID env variable'
  );
}

export const wagmiConfig = defaultWagmiConfig({
  chains: wagmiChains,
  projectId,
  metadata,
  ssr: true,
});

createWeb3Modal({
  wagmiConfig,
  projectId,
  metadata,
  enableAnalytics: true,
  themeMode: 'dark',
  themeVariables: {
    '--w3m-color-mix': 'hsl(var(--primary))',
    '--w3m-accent': 'hsl(var(--primary))',
    '--w3m-border-radius-master': 'var(--radius)',
  },
});
