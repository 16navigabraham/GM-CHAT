import { mainnet, sepolia, base } from 'viem/chains';

export const APP_NAME = 'Web3 Wallet Connector';
export const APP_DESCRIPTION =
  'Integrate the WalletConnect SDK to enable users to connect their wallets to the application.';

export const wagmiChains = [mainnet, sepolia, base] as const;

export const metadata = {
  name: APP_NAME,
  description: APP_DESCRIPTION,
  url: 'https://web3modal.com', // origin must match your domain & subdomain
  icons: ['https://avatars.githubusercontent.com/u/37784886'],
};