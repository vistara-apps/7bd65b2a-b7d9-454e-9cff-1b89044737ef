# SovereignID Bot

Your secure, self-sovereign digital identity on Telegram.

## Features

- 🔐 **Self-Sovereign Identity**: Create and manage your own decentralized digital ID
- 🔑 **Secure Key Management**: Your keys, your control - never stored on servers
- ⚡ **One-Click Web3 Login**: Seamlessly authenticate with dApps
- 🛡️ **Blockchain Security**: Built on Base for cryptographic verification
- 🔄 **Easy Recovery**: Secure recovery with mnemonic phrases
- ✅ **Verifiable Credentials**: Attach verified credentials to your identity

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sovereignid-bot
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.local.example .env.local
```

4. Add your OnchainKit API key to `.env.local`:
```
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Ethereum L2)
- **Identity**: OnchainKit for Web3 identity
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Architecture

### Data Model

**User Entity**:
- `telegramUserId`: Unique Telegram user identifier
- `didAddress`: Decentralized identifier (DID)
- `encryptedMnemonic`: Encrypted recovery phrase
- `recoveryPhraseHash`: Hash for verification
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

**VerifiableCredential Entity**:
- `credentialId`: Unique credential identifier
- `issuerDid`: DID of credential issuer
- `subjectDid`: DID of credential subject
- `schema`: Credential schema URL
- `credentialData`: Credential attributes
- `issueDate`: Issuance timestamp

### User Flows

1. **Identity Creation**:
   - User initiates creation
   - System generates secure key pair
   - Mnemonic phrase displayed for backup
   - DID created and displayed
   - User confirms backup

2. **Identity Recovery**:
   - User enters mnemonic phrase
   - System verifies and reconstructs keys
   - DID regenerated
   - Access restored

3. **Web3 Login**:
   - dApp requests authentication
   - User approves in bot
   - Signed message returned
   - User logged in

## Security

- 🔐 End-to-end encryption for all sensitive data
- 🔑 Private keys never leave user's device
- 🛡️ Blockchain-based identity verification
- ✅ Secure recovery mechanisms

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## License

MIT License - see LICENSE file for details

## Support

For support, please open an issue or contact us through Telegram.
