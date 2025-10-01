'use client';

import { Shield, Lock, Zap, Key, CheckCircle2, Globe } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Blockchain Security',
    description: 'Your identity is secured on Base blockchain with cryptographic verification',
  },
  {
    icon: Lock,
    title: 'End-to-End Encryption',
    description: 'All your data is encrypted. Only you have access to your private keys',
  },
  {
    icon: Zap,
    title: 'One-Click Login',
    description: 'Seamlessly authenticate with Web3 apps using your digital identity',
  },
  {
    icon: Key,
    title: 'Self-Custody',
    description: 'You control your keys and identity. No third-party can access your data',
  },
  {
    icon: CheckCircle2,
    title: 'Verifiable Credentials',
    description: 'Attach verified credentials to prove attributes without revealing personal info',
  },
  {
    icon: Globe,
    title: 'Universal Identity',
    description: 'Use your identity across multiple dApps and platforms seamlessly',
  },
];

export function Features() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Why SovereignID?</h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Take control of your digital identity with cutting-edge blockchain technology
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div 
              key={index}
              className="glass-card p-6 hover:bg-opacity-20 transition-all duration-200 group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-16 glass-card p-8 max-w-4xl mx-auto text-center">
        <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
        <p className="text-gray-300 mb-6">
          Join thousands of users who have taken control of their digital identity
        </p>
        <button className="btn-primary text-lg px-8 py-4">
          Create Your Identity Now
        </button>
      </div>
    </section>
  );
}
