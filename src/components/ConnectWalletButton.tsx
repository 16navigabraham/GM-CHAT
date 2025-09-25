'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useWallet } from '@/hooks/use-wallet';
import { ChevronDown, LogOut } from 'lucide-react';
import { formatUnits } from 'viem';

export function ConnectWalletButton() {
  const { open, isConnected, disconnect, truncatedAddress, chain, balance } = useWallet();

  const formattedBalance = balance
    ? `${parseFloat(formatUnits(balance.value, balance.decimals)).toFixed(4)} ${balance.symbol}`
    : '...';

  if (isConnected && truncatedAddress) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={chain?.iconUrl} />
              <AvatarFallback>{chain?.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-mono text-xs">{truncatedAddress}</div>
              {balance && <div className="text-xs text-muted-foreground">{formattedBalance}</div>}
            </div>
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => disconnect()}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Disconnect</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Button onClick={() => open()} className="transition-colors duration-300">
      Connect Wallet
    </Button>
  );
}
