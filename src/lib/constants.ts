import { mainnet, sepolia, base } from 'viem/chains';

export const APP_NAME = 'GM-CHAT';
export const APP_DESCRIPTION = 'Say GM to the world, build your streak, and connect with the community.';

export const wagmiChains = [mainnet, sepolia, base] as const;

export const metadata = {
  name: APP_NAME,
  description: APP_DESCRIPTION,
  url: 'https://web3modal.com', // origin must match your domain & subdomain
  icons: ['https://avatars.githubusercontent.com/u/37784886'],
};
