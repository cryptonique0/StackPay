# StackPay - Quick Start Guide

## 🚀 Start Using StackPay in 5 Minutes

### Step 1: Set Up Your Wallet (2 minutes)

1. **Download Leather Wallet**: https://leather.io
2. **Create account** and write down seed phrase
3. **Get testnet STX**: https://faucet.stacks.org (free!)
4. **Connect to StackPay**:
   - Visit http://localhost:3000
   - Click "Connect Wallet"
   - Approve in Leather wallet

### Step 2: Deploy Contract (1 minute)

If you don't have a deployed contract:

```bash
# Install Clarinet (if not already installed)
curl --proto '=https' --tlsv1.2 -sSf https://sh.clarinet.dev | bash

# Deploy to testnet
clarinet new stackpay-deploy
cd stackpay-deploy
cp ../contracts/stackpay.clar contracts/
clarinet deploy --network testnet
```

Copy the deployed contract address and update `.env.local`:
```env
NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS=ST1YOURADDRESS
```

### Step 3: Start the App (2 minutes)

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

---

## 💼 Create Your First Salary Stream

### As an Employer:

1. **Click "Create Stream"**
2. **Fill in the form**:
   - **Employee Address**: Employee's Stacks address (STxxx...)
   - **Rate Per Block**: 100000 (= 0.1 STX per block, roughly $30/month)
   - **Initial Fund**: 1000000 (= 1 STX)
3. **Click "Create Stream"**
4. **Approve transaction** in wallet
5. **Wait for confirmation**

### As an Employee:

1. **Go to "Dashboard"**
2. **Filter "As Employee"**
3. **Find your salary stream**
4. **Click "Withdraw"** when you have pending STX
5. **Approve in wallet**
6. **Enjoy your salary! 🎉**

---

## 💰 Salary Rates Reference

**Rate Per Block** (in microSTX):
- 1 STX = 1,000,000 microSTX
- Stacks produces ~1 block every 10 minutes
- ~6 blocks per hour
- ~144 blocks per day

**Examples**:
| Monthly Salary | Rate/Block | Fund Needed |
|---|---|---|
| $1,000 | 34,722 | 1,000 STX |
| $2,000 | 69,444 | 2,000 STX |
| $3,000 | 104,166 | 3,000 STX |
| $5,000 | 173,611 | 5,000 STX |

---

## 📱 Features You Can Use

### ✅ Implemented
- ✅ Create salary streams
- ✅ Withdraw accrued salary
- ✅ Pause/resume streams
- ✅ Cancel streams (refund balance)
- ✅ Top-up streams (add more funds)
- ✅ View stream statistics
- ✅ Filter by employer/employee

### 🔄 For Next Update
- Dashboard analytics
- Stream history
- Automatic withdrawals
- Multi-currency support

---

## 🧠 How It Works

```
EMPLOYER deposits STX
    ↓
Creates stream with payment rate
    ↓
STX accrues to EMPLOYEE every block
    ↓
EMPLOYEE can withdraw anytime
    ↓
Balance decreases as salary is withdrawn
    ↓
EMPLOYER can top-up when balance runs low
```

---

## ⚙️ Configuration

### Change Network

```env
# Development (testnet)
NEXT_PUBLIC_NETWORK=testnet

# Production (mainnet - REAL STX!)
NEXT_PUBLIC_NETWORK=mainnet
```

### Change Contract

```env
NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS=ST1NEWADDRESS
NEXT_PUBLIC_STACKPAY_CONTRACT_NAME=stackpay
```

### WalletConnect Setup

```bash
# 1. Go to https://cloud.reown.com
# 2. Create a new project
# 3. Copy Project ID
# 4. Add to .env.local
NEXT_PUBLIC_WC_PROJECT_ID=your_id_here
```

---

## 🧪 Testing Checklist

- [ ] Wallet connected
- [ ] STX balance visible
- [ ] Can create stream
- [ ] Stream appears in dashboard
- [ ] Can see accrued amount
- [ ] Can withdraw salary
- [ ] Can pause/resume
- [ ] Can cancel stream

---

## 📊 Viewing Your Streams

### Dashboard shows:
- 📈 Total active streams
- 💰 Contract balance
- ⏳ Your pending salary
- 📋 Filter by role (employer/employee)

### Stream Card shows:
- 👤 Employer & employee addresses
- 💵 Current balance
- 📊 Payment rate
- 💸 Total withdrawn
- ⏱️ Accrued pending amount

---

## 🆘 Troubleshooting

### Problem: "Wallet not connecting"
1. Install Leather wallet: https://leather.io
2. Create account
3. Reload page
4. Click "Connect Wallet" again

### Problem: "No STX balance"
1. Go to https://faucet.stacks.org
2. Enter your address (starts with ST)
3. Request free testnet STX
4. Wait 1-5 minutes

### Problem: "Contract not found"
1. Make sure you deployed the contract
2. Copy deployed address to `.env.local`
3. Restart dev server (`npm run dev`)

### Problem: "Transaction failed"
1. Check you have enough STX
2. Try again
3. Check recent TX on https://explorer.stacks.co

---

## 🔗 Useful Links

- **Wallet**: https://leather.io
- **Faucet**: https://faucet.stacks.org
- **Explorer**: https://explorer.stacks.co
- **Docs**: https://docs.stacks.co
- **Support**: https://discord.gg/stacks

---

## 💡 Pro Tips

1. **Start small**: Test with small amounts first
2. **Use testnet**: Practice on testnet before mainnet
3. **Save seed phrase**: Write it down and keep it safe
4. **Never share keys**: Never give anyone your private key
5. **Monitor balance**: Check contract balance before creating streams

---

## 📞 Need Help?

1. Read [WALLET_SETUP.md](./WALLET_SETUP.md) for wallet help
2. Read [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for deployment help
3. Visit Stacks Discord: https://discord.gg/stacks
4. Check Stacks Docs: https://docs.stacks.co

---

**Enjoy using StackPay! 🚀**
