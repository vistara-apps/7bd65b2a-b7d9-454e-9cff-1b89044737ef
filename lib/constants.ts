/**
 * Application constants
 */

export const APP_NAME = 'SovereignID Bot';
export const APP_DESCRIPTION = 'Your secure, self-sovereign digital identity on Telegram';

export const DID_METHODS = {
  KEY: 'did:key',
  ETHR: 'did:ethr',
  WEB: 'did:web',
} as const;

export const CREDENTIAL_SCHEMAS = {
  KYC: 'https://schema.org/KYCCredential',
  EDUCATION: 'https://schema.org/EducationalCredential',
  EMPLOYMENT: 'https://schema.org/EmploymentCredential',
} as const;

export const STORAGE_KEYS = {
  DID: 'sovereignid_did',
  ENCRYPTED_MNEMONIC: 'sovereignid_encrypted_mnemonic',
  USER_PREFERENCES: 'sovereignid_preferences',
} as const;

export const TELEGRAM_BOT_COMMANDS = {
  START: '/start',
  CREATE_ID: '/create',
  RECOVER_ID: '/recover',
  VIEW_ID: '/view',
  HELP: '/help',
} as const;

export const ERROR_MESSAGES = {
  INVALID_MNEMONIC: 'Invalid recovery phrase. Please check and try again.',
  GENERATION_FAILED: 'Failed to generate identity. Please try again.',
  RECOVERY_FAILED: 'Failed to recover identity. Please verify your recovery phrase.',
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
} as const;

export const SUCCESS_MESSAGES = {
  IDENTITY_CREATED: 'Your digital identity has been created successfully!',
  IDENTITY_RECOVERED: 'Your identity has been recovered successfully!',
  CREDENTIAL_ISSUED: 'Credential has been issued to your identity.',
} as const;
