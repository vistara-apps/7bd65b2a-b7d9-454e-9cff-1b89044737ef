'use client';

import { Shield, Lock, Zap } from 'lucide-react';

export function Hero() {
  return (
    <section className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-surface px-4 py-2 rounded-full mb-6">
          <Shield className="w-4 h-4 text-accent" />
          <span className="text-sm text-gray-300">Secure • Decentralized • Self-Sovereign</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
          Your Digital Identity,
          <br />
          Your Control
        </h1>
        
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Create secure, self-sovereign digital IDs on Telegram. 
          Enable seamless Web3 logins without compromising your privacy.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <div className="flex items-center gap-2 bg-surface px-4 py-2 rounded-lg">
            <Lock className="w-5 h-5 text-accent" />
            <span className="text-sm">End-to-End Encrypted</span>
          </div>
          <div className="flex items-center gap-2 bg-surface px-4 py-2 rounded-lg">
            <Zap className="w-5 h-5 text-accent" />
            <span className="text-sm">One-Click Login</span>
          </div>
          <div className="flex items-center gap-2 bg-surface px-4 py-2 rounded-lg">
            <Shield className="w-5 h-5 text-accent" />
            <span className="text-sm">Self-Custody Keys</span>
          </div>
        </div>
      </div>
    </section>
  );
}
