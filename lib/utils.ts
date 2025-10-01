/**
 * Utility functions for SovereignID Bot
 */

/**
 * Generate a mock DID (Decentralized Identifier)
 * In production, this would use proper DID generation libraries
 */
export function generateDID(): string {
  const randomString = Math.random().toString(36).substring(2, 15) + 
                       Math.random().toString(36).substring(2, 15);
  return `did:key:z6Mk${randomString}`;
}

/**
 * Generate a mock mnemonic phrase
 * In production, this would use BIP39 standard
 */
export function generateMnemonic(): string {
  const words = [
    'abandon', 'ability', 'able', 'about', 'above', 'absent', 'absorb', 'abstract',
    'absurd', 'abuse', 'access', 'accident', 'account', 'accuse', 'achieve', 'acid'
  ];
  
  const mnemonic: string[] = [];
  for (let i = 0; i < 12; i++) {
    mnemonic.push(words[Math.floor(Math.random() * words.length)]);
  }
  
  return mnemonic.join(' ');
}

/**
 * Validate mnemonic phrase format
 */
export function validateMnemonic(mnemonic: string): boolean {
  const words = mnemonic.trim().split(/\s+/);
  return words.length === 12 || words.length === 24;
}

/**
 * Format DID for display
 */
export function formatDID(did: string, maxLength: number = 20): string {
  if (did.length <= maxLength) return did;
  const start = did.substring(0, maxLength / 2);
  const end = did.substring(did.length - maxLength / 2);
  return `${start}...${end}`;
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}

/**
 * Hash recovery phrase for verification
 * In production, use proper cryptographic hashing
 */
export function hashRecoveryPhrase(phrase: string): string {
  // Simple hash for demo purposes
  let hash = 0;
  for (let i = 0; i < phrase.length; i++) {
    const char = phrase.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}
