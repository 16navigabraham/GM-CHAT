'use client';

import { useWeb3Modal } from '@web3modal/wagmi/react';
import { useAccount, useDisconnect, useBalance } from 'wagmi';

export function useWallet() {
  const { open } = useWeb3Modal();
  const { address, isConnected, chain } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });

  const truncatedAddress = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : undefined;

  return {
    open,
    address,
    isConnected,
    chain,
    disconnect,
    truncatedAddress,
    balance,
  };
}
