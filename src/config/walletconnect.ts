import { createWeb3Modal } from '@web3modal/wagmi/react';
import { defaultWagmiConfig } from '@web3modal/wagmi/react/config';
import { http } from 'wagmi';
import { alchemy } from 'wagmi/chains';

import { wagmiChains, metadata } from '@/lib/constants';

// 1. Get projectId from https://cloud.walletconnect.com
const projectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'YOUR_PROJECT_ID';

if (!projectId || projectId === 'YOUR_PROJECT_ID') {
  console.warn(
    'You need to provide a NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID env variable'
  );
}

// 2. Get Alchemy API key from https://www.alchemy.com/
const alchemyApiKey = process.env.NEXT_PUBLIC_ALCHEMY_API_KEY || 'YOUR_ALCHEMY_API_KEY';

if (!alchemyApiKey || alchemyApiKey === 'YOUR_ALCHEMY_API_KEY') {
  console.warn(
    'You need to provide a NEXT_PUBLIC_ALCHEMY_API_KEY env variable'
  );
}

export const wagmiConfig = defaultWagmiConfig({
  chains: wagmiChains,
  projectId,
  metadata,
  ssr: true,
  transports: {
    [alchemy.id]: http(`https://base-mainnet.g.alchemy.com/v2/${alchemyApiKey}`),
  },
});

createWebModal({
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