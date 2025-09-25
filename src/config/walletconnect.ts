import { createWeb3Modal } from '@web3modal/wagmi/react';
import { defaultWagmiConfig } from '@web3modal/wagmi/react/config';
import { http } from 'wagmi';
import { base } from 'wagmi/chains';

import { wagmiChains, metadata } from '@/lib/constants';

// 1. Get projectId from https://cloud.walletconnect.com
const projectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || '12345678901234567890123456789012';

if (projectId === '12345678901234567890123456789012') {
  console.warn(
    'Warning: NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is not set. Using a placeholder. WalletConnect will not work.'
  );
}


// 2. Get Alchemy API key from https://www.alchemy.com/
const alchemyApiKey = process.env.NEXT_PUBLIC_ALCHEMY_API_KEY || 'default-key';

if (alchemyApiKey === 'default-key') {
  console.warn(
    'Warning: NEXT_PUBLIC_ALCHEMY_API_KEY is not set. Using a placeholder. Blockchain data fetching might be affected.'
  );
}


export const wagmiConfig = defaultWagmiConfig({
  chains: wagmiChains,
  projectId,
  metadata,
  ssr: true,
  transports: {
    [base.id]: http(`https://base-mainnet.g.alchemy.com/v2/${alchemyApiKey}`),
  },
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
