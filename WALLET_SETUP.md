# Stacks Wallet Setup Guide - Getting Your Private Key

## 🔐 Overview

This guide shows you how to set up a Stacks wallet and securely obtain your private key for the StackPay application.

---

## 1. Leather Wallet (Most Recommended)

### Installation
1. Visit https://leather.io
2. Download extension for your browser (Chrome, Firefox, Safari)
3. Click "Add to Browser"
4. Authorize the extension

### Setup Account
1. Click Leather icon in browser
2. Click "Create New Wallet"
3. **IMPORTANT**: Write down your 24-word seed phrase somewhere safe (physical paper is best)
4. Confirm recovery phrase
5. Set a strong password

### Get Private Key
⚠️ **WARNING**: Never share your private key with anyone!

1. Open Leather wallet
2. Click Settings (⚙️ icon)
3. Go to "Security"
4. Click "Display Secret Key"
5. Enter your password
6. Your private key will be displayed
7. **Copy and store securely** (password manager or safe)

### Fund Your Account
- **Testnet**: Use https://faucet.stacks.org (free STX)
- **Mainnet**: Send STX from exchange or another wallet

---

## 2. Xverse Wallet (Bitcoin + Stacks)

### Installation
1. Go to https://www.xverse.app
2. Download extension
3. Add to your browser

### Setup Account
1. Click Xverse icon
2. "Create New Wallet"
3. Choose "Stacks"
4. Save your 12-word seed phrase
5. Create a strong password

### Get Private Key
1. Open Xverse wallet
2. Click your account name at top
3. "Account Settings"
4. "Security & Privacy"
5. "Show Private Key"
6. Confirm with password
7. Copy your private key

### Fund Your Account
1. Click "Receive"
2. Copy your Stacks address (starts with "SP" or "ST")
3. Send STX to this address
4. Wait for confirmation

---

## 3. Stacks CLI (For Developers)

### Installation
```bash
npm install -g @stacks/cli
```

### Generate New Account
```bash
stx generate

# Output will show:
# - Public Key
# - Private Key  
# - Stacks Address (STxxxx...)
```

### Save Your Keys Safely
```bash
# Create a .env file (NEVER commit to git)
echo "STACKS_PRIVATE_KEY=your_private_key_here" > .env.local
echo ".env.local" >> .gitignore
```

### Use in Application
```javascript
const privateKey = process.env.STACKS_PRIVATE_KEY;
// Never log or expose this!
```

---

## 4. Using Private Key in StackPay

### Step 1: Get Your Private Key
Choose one of the methods above (Leather recommended)

### Step 2: Store Safely
```bash
# Option A: Environment Variable
echo "STACKS_PRIVATE_KEY=your_key" >> .env.local

# Option B: Password Manager
# Store in 1Password, LastPass, or similar

# Option C: Hardware Wallet
# Keep key on hardware wallet (most secure)
```

### Step 3: Never Expose
Make sure:
- ❌ Never put in `git commit`
- ❌ Never put in browser console
- ❌ Never share via email
- ❌ Never hardcode in app
- ✅ Always use environment variables
- ✅ Always use .gitignore

### Step 4: Update .env.local
```env
NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS=ST1YOURADDRESS
NEXT_PUBLIC_STACKPAY_CONTRACT_NAME=stackpay
NEXT_PUBLIC_NETWORK=testnet
STACKS_PRIVATE_KEY=your_private_key_here
```

---

## 💰 Getting Test STX

### Testnet Faucet (Free STX)
1. Go to https://faucet.stacks.org
2. Enter your Stacks address (starts with ST)
3. Click "Request STX"
4. Wait for confirmation (1-5 minutes)
5. 500 test STX will appear in your wallet

### Mainnet STX
You need to purchase real STX:
- **Exchanges**: Kraken, Binance, OKX
- **DeFi**: Swap on DEX
- **Direct**: Buy from friends
- **Mining**: Run a Stacks node

⚠️ **MAINNET COSTS REAL MONEY** - Test on testnet first!

---

## 🔄 Common Tasks

### Switch Between Networks

**In Leather Wallet**:
1. Click Leather icon
2. At top, click "Mainnet" or "Testnet"
3. Choose desired network
4. Confirm

**In Application**:
Update `.env.local`:
```env
# For testnet
NEXT_PUBLIC_NETWORK=testnet
NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS=ST1TESTNETADDRESS

# For mainnet
NEXT_PUBLIC_NETWORK=mainnet
NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS=SP1MAINNETADDRESS
```

### Backup Your Seed Phrase

1. Write down all 24 words in order
2. Store in secure location (safe, vault, safe deposit box)
3. Never store digitally without encryption
4. Never share with anyone
5. Never lose it (you need it for recovery)

### Recover Lost Account

1. Open wallet extension
2. "Restore from Recovery Phrase"
3. Enter your 24-word seed phrase
4. Set new password
5. Your account and funds are recovered

---

## 🛡️ Security Checklist

- [ ] Created wallet with strong password (12+ chars)
- [ ] Saved seed phrase in secure location
- [ ] Tested recovery (on testnet first!)
- [ ] Added private key to .env.local only
- [ ] Added .env.local to .gitignore
- [ ] Never shared private key or seed
- [ ] Using hardware wallet for large amounts (optional but recommended)
- [ ] Enabled 2FA in wallet (if available)

---

## 🚨 If Your Private Key Leaks

**IMMEDIATELY:**
1. Stop using that account
2. Move funds to new secure wallet
3. Create new account with new key
4. Never use leaked key again

---

## 📖 Learn More

- **Stacks Docs**: https://docs.stacks.co/understand-stacks
- **Leather Support**: https://support.leather.io
- **Xverse Support**: https://support.xverse.app
- **Security Best Practices**: https://docs.stacks.co/understand-stacks/security

---

## 💡 Tips

1. **Start with Testnet**: Practice on testnet before mainnet
2. **Small Amounts**: Start with small transactions
3. **Multiple Wallets**: Consider separate wallets for different purposes
4. **Hardware Wallets**: For large amounts, use Ledger or Trezor
5. **Regular Backups**: Regularly backup your seed phrase in different locations

---

## ❓ Frequently Asked Questions

### Q: Is it safe to use web wallets?
A: Yes, but hardware wallets are more secure for large amounts.

### Q: Can I recover my account if I lose my seed phrase?
A: No. If you lose your seed phrase, you lose access forever. Back it up!

### Q: What's the difference between public and private key?
A: Public key (address) is like an email - safe to share. Private key is like your password - never share!

### Q: Can I use the same wallet for Bitcoin and Stacks?
A: Xverse supports both. Leather is Stacks-focused but also supports Bitcoin.

### Q: How long does it take to receive testnet STX?
A: Usually 1-5 minutes from the faucet.

---

Need help? Join Stacks Discord: https://discord.gg/stacks
