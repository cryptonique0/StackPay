# StackPay - Deployment & Setup Guide

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18+ installed
- npm or yarn
- A Stacks wallet (see Wallet Setup section)

### 2. Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
```

### 3. Configure Environment Variables

Update `.env.local` with your values:

```env
# Contract deployed address (get this after deploying the contract)
NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS=ST1YOURDEPLOYEDADDRESS

# Contract name (matches your Clarity contract file)
NEXT_PUBLIC_STACKPAY_CONTRACT_NAME=stackpay

# Network: testnet or mainnet
NEXT_PUBLIC_NETWORK=testnet

# WalletConnect Project ID (get from https://cloud.reown.com/)
NEXT_PUBLIC_WC_PROJECT_ID=your_project_id_here

# App info
NEXT_PUBLIC_APP_NAME=StackPay
NEXT_PUBLIC_APP_ICON=/logo.png
```

### 4. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000 in your browser.

---

## 📋 Smart Contract Deployment

### Using Clarinet (Recommended)

1. **Install Clarinet**
   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.clarinet.dev | bash
   ```

2. **Create Clarinet Project**
   ```bash
   clarinet new stackpay-deployment
   cd stackpay-deployment
   ```

3. **Copy Contract**
   ```bash
   cp ../contracts/stackpay.clar contracts/
   ```

4. **Test Locally**
   ```bash
   clarinet test
   ```

5. **Deploy to Testnet**
   ```bash
   # Set up your Stacks wallet first
   clarinet deploy --network testnet
   ```

6. **Deploy to Mainnet**
   ```bash
   clarinet deploy --network mainnet
   ```

### Manual Deployment via Stacks API

1. Get your contract deployment transaction ready
2. Sign with your wallet's private key
3. Submit to the Stacks network
4. Wait for confirmation
5. Update `NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS` in `.env.local`

---

## 🔐 Wallet Setup & Private Key Management

### Recommended Wallets for Stacks

#### 1. **Leather Wallet** (Browser Extension)
- **Official Site**: https://leather.io
- **Download**: Available for Chrome, Firefox, Safari
- **Features**:
  - Hardware wallet support
  - Multi-signature wallets
  - Built-in staking
  - Best security practices

**Getting Private Key from Leather**:
1. Open Leather wallet
2. Click Settings → Security
3. Click "Reveal Secret Key"
4. Copy your 24-word seed phrase
5. **NEVER share this with anyone!**

#### 2. **Xverse Wallet** (Browser Extension)
- **Official Site**: https://www.xverse.app
- **Download**: Chrome, Firefox, Edge
- **Features**:
  - Bitcoin & Stacks support
  - Advanced transaction controls
  - Good for developers

**Getting Private Key from Xverse**:
1. Open Xverse wallet
2. Settings → Security & Privacy
3. Export Private Key
4. Confirm with password
5. Copy the private key carefully

#### 3. **Stacks.js CLI** (Command Line)
For developers who prefer CLI tools:

```bash
# Install Stacks CLI
npm install -g @stacks/cli

# Generate new account
stx generate

# This will create:
# - Public Key
# - Private Key
# - Stacks Address
```

#### 4. **Desktop Wallets**
- **STX-wallet** (GitHub: stx-wallet/stx-wallet)
- **Alex Lab** (Full stack DeFi)

---

## ⚠️ Private Key Security Best Practices

### DO's:
✅ Use hardware wallets (Ledger, Trezor)
✅ Store seed phrases in secure locations (physical safe, vault)
✅ Use environment variables for sensitive data
✅ Never commit `.env.local` to git
✅ Rotate keys regularly
✅ Use testnet first for testing

### DON'Ts:
❌ Never share your private key or seed phrase
❌ Never store in plain text files
❌ Never paste in browsers or forms
❌ Never use the same key across different apps
❌ Never commit env files to GitHub
❌ Never use in production without security audit

---

## 🌐 Network Configuration

### Testnet (Recommended for Development)
```env
NEXT_PUBLIC_NETWORK=testnet
NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS=ST1TESTNET_ADDRESS
```

Get free testnet STX:
- https://faucet.stacks.org

### Mainnet (Production)
```env
NEXT_PUBLIC_NETWORK=mainnet
NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS=SP1MAINNET_ADDRESS
```

⚠️ **USE REAL STX ON MAINNET - TRANSACTION COSTS REAL MONEY**

---

## 📊 Smart Contract Features

### Create Stream
- Employer funds a stream for an employee
- Set payment rate per block
- Employee can withdraw accrued salary

### Withdraw
- Employee withdraws accrued salary
- Contract calculates: (current_block - last_withdraw_block) × rate_per_block

### Update Rate
- Employer can change payment rate
- Effective immediately

### Pause/Resume
- Employer can pause stream (no more accrual)
- Resume to continue payments

### Top-up
- Add more funds to existing stream
- Extends stream duration

### Cancel
- Employer cancels stream
- Refunds remaining balance to employer

---

## 🧪 Testing

```bash
# Run tests
npm run test

# Run linter
npm run lint

# Build for production
npm run build
```

---

## 📦 Environment Setup

### Required Environment Variables:
```
NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS
NEXT_PUBLIC_STACKPAY_CONTRACT_NAME
NEXT_PUBLIC_NETWORK
NEXT_PUBLIC_WC_PROJECT_ID
NEXT_PUBLIC_APP_NAME
NEXT_PUBLIC_APP_ICON
```

### Optional:
```
STACKS_API_URL  (defaults to official node)
LOG_LEVEL       (debug, info, warn, error)
```

---

## 🚨 Common Issues

### Issue: "Contract address is not defined"
**Solution**: Update `.env.local` with deployed contract address

### Issue: "WalletConnect Project ID missing"
**Solution**: 
1. Go to https://cloud.reown.com
2. Create a new project
3. Copy Project ID
4. Add to `.env.local`

### Issue: "Network mismatch"
**Solution**: Ensure wallet network matches NEXT_PUBLIC_NETWORK setting

### Issue: "Insufficient balance"
**Solution**: Use testnet faucet or fund with real STX on mainnet

---

## 📚 Useful Links

- **Stacks Docs**: https://docs.stacks.co
- **Clarity Language**: https://clarity-lang.org
- **Stacks.js**: https://github.com/stacks-network/stacks.js
- **Official Faucet**: https://faucet.stacks.org
- **Block Explorer**: https://explorer.stacks.co

---

## 🤝 Support

For issues or questions:
1. Check the documentation above
2. Review Stacks docs at https://docs.stacks.co
3. Ask on Stacks Discord: https://discord.gg/stacks
4. Create an issue on GitHub

---

## 📄 License

MIT License - See LICENSE file for details
