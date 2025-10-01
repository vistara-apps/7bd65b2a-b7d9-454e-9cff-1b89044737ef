export interface User {
  telegramUserId: string;
  didAddress: string;
  encryptedMnemonic: string;
  recoveryPhraseHash: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface VerifiableCredential {
  credentialId: string;
  issuerDid: string;
  subjectDid: string;
  schema: string;
  credentialData: Record<string, any>;
  issueDate: Date;
}

export interface IdentityState {
  did: string | null;
  mnemonic: string | null;
  isCreated: boolean;
  isRecovering: boolean;
}

export type CreateIdentityStep = 'intro' | 'generating' | 'backup' | 'complete';
export type RecoveryStep = 'input' | 'verifying' | 'success';
