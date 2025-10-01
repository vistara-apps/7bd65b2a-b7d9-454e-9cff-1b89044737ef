'use client';

import { useState } from 'react';
import { Shield, Key, CheckCircle2, Copy } from 'lucide-react';

type Step = 'intro' | 'generating' | 'backup' | 'complete';

export function CreateIdentity() {
  const [step, setStep] = useState<Step>('intro');
  const [did, setDid] = useState<string>('');
  const [mnemonic, setMnemonic] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const generateIdentity = async () => {
    setStep('generating');
    
    // Simulate identity generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock DID and mnemonic
    const mockDid = `did:key:z6Mk${Math.random().toString(36).substring(2, 15)}`;
    const mockMnemonic = 'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about';
    
    setDid(mockDid);
    setMnemonic(mockMnemonic);
    setStep('backup');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const completeSetup = () => {
    setStep('complete');
  };

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="glass-card p-8">
          {step === 'intro' && (
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-3xl font-bold mb-4">Create Your Digital ID</h2>
              <p className="text-gray-300 mb-8 max-w-xl mx-auto">
                Generate a secure, self-sovereign digital identity that you fully control. 
                Your keys, your identity, your data.
              </p>

              <button 
                onClick={generateIdentity}
                className="btn-primary text-lg px-8 py-4"
              >
                Create Digital ID
              </button>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className="bg-surface bg-opacity-50 p-4 rounded-lg">
                  <Shield className="w-6 h-6 text-accent mb-2" />
                  <h3 className="font-semibold mb-1">Blockchain Secured</h3>
                  <p className="text-sm text-gray-400">Your identity is secured on Base blockchain</p>
                </div>
                <div className="bg-surface bg-opacity-50 p-4 rounded-lg">
                  <Key className="w-6 h-6 text-accent mb-2" />
                  <h3 className="font-semibold mb-1">Secure Recovery</h3>
                  <p className="text-sm text-gray-400">Easy recovery with your mnemonic phrase</p>
                </div>
              </div>
            </div>
          )}

          {step === 'generating' && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Generating Your Identity...</h2>
              <p className="text-gray-300">Creating secure keys and DID</p>
            </div>
          )}

          {step === 'backup' && (
            <div>
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Key className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Backup Your Recovery Phrase</h2>
                <p className="text-gray-300">Write down these words in order. You'll need them to recover your identity.</p>
              </div>

              <div className="bg-surface bg-opacity-50 p-6 rounded-lg mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-accent">Recovery Phrase</span>
                  <button
                    onClick={() => copyToClipboard(mnemonic)}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-accent transition-colors duration-200"
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {mnemonic.split(' ').map((word, index) => (
                    <div key={index} className="bg-bg p-3 rounded text-center">
                      <span className="text-xs text-gray-500 block mb-1">{index + 1}</span>
                      <span className="font-mono text-sm">{word}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface bg-opacity-50 p-4 rounded-lg mb-6">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-gray-300">
                    <p className="font-semibold mb-1">Keep this phrase safe!</p>
                    <p>Never share it with anyone. Store it securely offline. Anyone with this phrase can access your identity.</p>
                  </div>
                </div>
              </div>

              <div className="bg-bg bg-opacity-50 p-4 rounded-lg mb-6">
                <p className="text-xs text-gray-400 mb-2">Your DID:</p>
                <div className="flex items-center gap-2">
                  <code className="text-sm font-mono text-accent flex-1 break-all">{did}</code>
                  <button
                    onClick={() => copyToClipboard(did)}
                    className="text-gray-400 hover:text-accent transition-colors duration-200"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button 
                onClick={completeSetup}
                className="btn-primary w-full"
              >
                I've Saved My Recovery Phrase
              </button>
            </div>
          )}

          {step === 'complete' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-3xl font-bold mb-4">Identity Created!</h2>
              <p className="text-gray-300 mb-8">
                Your self-sovereign digital identity is ready. You can now use it to log in to Web3 apps.
              </p>

              <div className="bg-surface bg-opacity-50 p-6 rounded-lg mb-6 text-left">
                <h3 className="font-semibold mb-4">Your DID:</h3>
                <div className="flex items-center gap-2 bg-bg p-3 rounded">
                  <code className="text-sm font-mono text-accent flex-1 break-all">{did}</code>
                  <button
                    onClick={() => copyToClipboard(did)}
                    className="text-gray-400 hover:text-accent transition-colors duration-200"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="btn-secondary flex-1">
                  View Identity
                </button>
                <button className="btn-primary flex-1">
                  Try Web3 Login
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
