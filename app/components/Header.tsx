'use client';

import { Shield } from 'lucide-react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';

export function Header() {
  return (
    <header className="border-b border-gray-800 bg-surface bg-opacity-50 backdrop-blur-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-fg">SovereignID</h1>
              <p className="text-xs text-gray-400">Self-Sovereign Identity</p>
            </div>
          </div>
          
          <Wallet>
            <ConnectWallet>
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8" />
                <Name className="text-sm" />
              </div>
            </ConnectWallet>
          </Wallet>
        </div>
      </div>
    </header>
  );
}
