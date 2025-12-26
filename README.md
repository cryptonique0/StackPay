

# StackPay — Decentralized Payroll & Salary Streaming on Stacks

StackPay is a decentralized payroll and salary streaming application built on the Stacks blockchain.  
It enables companies, DAOs, and founders to stream salaries to contributors in real time using block-based accrual, with full support for WalletConnect-enabled Stacks wallets.

Employees can withdraw earned wages at any time, while employers manage payroll in a transparent and non-custodial way.

## 📚 Quick Links

- **[Quick Start Guide](./QUICKSTART.md)** - Get started in 5 minutes
- **[Wallet Setup Guide](./WALLET_SETUP.md)** - How to set up a wallet and get private keys
- **[Deployment Guide](./DEPLOYMENT_GUIDE.md)** - Full deployment instructions
- **[Smart Contract](./contracts/stackpay.clar)** - Clarity smart contract source code

---

## 🚀 Features

### ✅ Implemented Core Features

**Employer Capabilities:**
- ✅ Create salary streams for employees
- ✅ Set payment rate per block
- ✅ Fund streams with STX
- ✅ Top-up existing streams with more funds
- ✅ Update payment rates
- ✅ Pause and resume streams
- ✅ Cancel streams and refund remaining balance
- ✅ View all employer statistics

**Employee Capabilities:**
- ✅ Receive and track salary streams
- ✅ View accrued pending salary
- ✅ Withdraw salary at any time
- ✅ View payment history
- ✅ Filter active streams
- ✅ See stream details (rate, balance, employer)

**Platform Features:**
- ✅ Real-time salary accrual per block
- ✅ Non-custodial (no middleman)
- ✅ Transparent on-chain transactions
- ✅ WalletConnect integration
- ✅ Responsive web dashboard
- ✅ Support for multiple wallets (Leather, Xverse, etc.)

---

## 🔐 Smart Contract Features

The Clarity smart contract (`stackpay.clar`) includes:

```clarity
;; Core Functions:
create-stream      - Employer creates new salary stream
withdraw           - Employee withdraws accrued salary
cancel-stream      - Employer cancels stream
update-stream-rate - Employer changes payment rate
pause-stream       - Employer pauses stream (no accrual)
resume-stream      - Employer resumes paused stream
top-up-stream      - Employer adds more funds

;; Read-only Functions:
get-stream         - Get stream details
get-accrued-amount - Get pending salary for employee
get-employee-streams - Get all streams for employee
get-employer-streams - Get all streams for employer
get-contract-stats - Get platform statistics
```

---

## 📋 How It Works

Stacks uses block height as a deterministic time source for salary accrual.

**Salary Calculation:**
```
Pending Salary = (current_block - last_withdrawal_block) × rate_per_block
```

**Example:**
- Rate: 100,000 microSTX per block (≈0.1 STX)
- 10 blocks elapsed since last withdrawal
- **Earned:** 1,000,000 microSTX (1 STX)

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TailwindCSS
- **Blockchain**: Stacks (Bitcoin L2)
- **Smart Contract**: Clarity (Stack's smart contract language)
- **Wallet Integration**: Stacks Connect SDK, WalletConnect
- **API**: Stacks.js v8+

---

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- A Stacks wallet (Leather recommended)

### Setup

```bash
# Clone repository
git clone https://github.com/cryptonique0/StackPay.git
cd StackPay

# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local
# Edit .env.local with your values

# Run development server
npm run dev

# Visit http://localhost:3000
```

See [QUICKSTART.md](./QUICKSTART.md) for detailed setup instructions.

---

## ⚙️ Configuration

### Environment Variables

Create `.env.local` file:

```env
# Deployed contract address (required after deployment)
NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS=ST1YOURADDRESS

# Contract name
NEXT_PUBLIC_STACKPAY_CONTRACT_NAME=stackpay

# Network (testnet or mainnet)
NEXT_PUBLIC_NETWORK=testnet

# WalletConnect Project ID (get from https://cloud.reown.com/)
NEXT_PUBLIC_WC_PROJECT_ID=your_project_id

# App configuration
NEXT_PUBLIC_APP_NAME=StackPay
NEXT_PUBLIC_APP_ICON=/logo.png
```

---

## 🚀 Deployment

### Deploy Smart Contract

```bash
# Using Clarinet (recommended)
clarinet new stackpay-deploy
cd stackpay-deploy
cp ../contracts/stackpay.clar contracts/
clarinet deploy --network testnet
```

### Deploy Frontend

```bash
# Build for production
npm run build

# Deploy to Vercel, Netlify, or any hosting
# Simply push to GitHub and configure deployment
```

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for full instructions.

---

## 👛 Wallet Setup

### Supported Wallets
- **Leather** (Recommended) - https://leather.io
- **Xverse** - https://www.xverse.app
- **Hiro Wallet** - https://wallet.hiro.so
- Any Stacks-compatible WalletConnect wallet

### Getting Your Private Key

See [WALLET_SETUP.md](./WALLET_SETUP.md) for detailed instructions on:
- Setting up Leather wallet
- Setting up Xverse wallet
- Using Stacks CLI
- Securing your private key
- Getting testnet STX

### Important Security Notes

⚠️ **NEVER:**
- ❌ Share your private key
- ❌ Commit `.env.local` to git
- ❌ Paste keys in browsers
- ❌ Use same key across apps

✅ **ALWAYS:**
- ✅ Use environment variables
- ✅ Store keys in password manager
- ✅ Use hardware wallet for large amounts
- ✅ Backup your seed phrase

---

## 💰 Get Testnet STX

For testing on testnet, get free STX:

```bash
# Visit Stacks Faucet
https://faucet.stacks.org

# Enter your address (STxxxxxxx...)
# Get 500 free testnet STX
```

---

## 📱 Using the Application

### Create a Salary Stream

1. **Connect wallet** - Click "Connect Wallet"
2. **Switch to employer view** - Dashboard → "As Employer"
3. **Create stream** - Fill in employee address, rate, and fund amount
4. **Approve transaction** - Sign in wallet
5. **Done!** - Stream is now active

### Withdraw Salary

1. **Switch to employee view** - Dashboard → "As Employee"
2. **Find your streams** - List of active streams
3. **Click withdraw** - On a stream with pending balance
4. **Approve transaction** - Sign in wallet
5. **Done!** - Salary withdrawn to your wallet

---

## 🧪 Testing

```bash
# Run tests
npm run test

# Run linter
npm run lint

# Build production version
npm run build

# Start production server
npm run start
```

---

## 📚 Project Structure

```
├── app/                      # Next.js app directory
│   ├── layout.jsx           # Root layout
│   ├── page.jsx             # Home page
│   ├── globals.css          # Global styles
│   └── dashboard/           # Dashboard page
├── components/              # React components
│   ├── ConnectWallet.jsx    # Wallet connection
│   ├── Dashboard.jsx        # Main dashboard
│   ├── CreateStream.jsx     # Stream creation form
│   ├── StreamCard.jsx       # Individual stream display
│   └── Withdraw.jsx         # Withdrawal component
├── contracts/               # Smart contracts
│   └── stackpay.clar       # Clarity contract
├── lib/                     # Utility functions
│   ├── stacks.js           # Stacks network config
│   └── contract.js         # Contract interaction
├── public/                  # Static assets
├── .env.local              # Environment variables
├── next.config.js          # Next.js config
├── package.json            # Dependencies
└── README.md               # This file
```

---

## 🔗 Useful Links

- **Stacks Documentation**: https://docs.stacks.co
- **Clarity Language**: https://clarity-lang.org
- **Stacks.js**: https://github.com/stacks-network/stacks.js
- **Block Explorer**: https://explorer.stacks.co
- **Faucet**: https://faucet.stacks.org
- **Discord**: https://discord.gg/stacks

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 🙏 Acknowledgments

- Built on [Stacks Blockchain](https://www.stacks.co/)
- Wallet integration via [Stacks Connect](https://github.com/stacks-network/connect)
- UI built with [Next.js](https://nextjs.org/) and [TailwindCSS](https://tailwindcss.com/)

---

## 📞 Support & Contact

- **GitHub Issues**: Create an issue for bugs or feature requests
- **Discord**: Join Stacks community at https://discord.gg/stacks
- **Docs**: See [WALLET_SETUP.md](./WALLET_SETUP.md) and [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

**Built with ❤️ for the Stacks community**


Employee capabilities:
- Earn salary in real time
- Withdraw salary on demand
- Authenticate via wallet connection
- No employer custody of funds

Protocol characteristics:
- Non-custodial smart contracts
- Block-based salary calculation
- Deterministic and auditable logic
- WalletConnect-powered access control

---

## Tech Stack

- Blockchain: Stacks
- Smart Contracts: Clarity
- Wallet Integration: WalletConnect
- Frontend: Next.js (App Router)
- Styling: Tailwind CSS
- Wallet SDK: @stacks/connect
- Transactions: @stacks/transactions

---

## WalletConnect Integration Details

Wallet connections are handled through the Stacks Connect SDK, which supports WalletConnect-compatible Stacks wallets.

Connection flow:
1. User initiates wallet connection from the interface
2. WalletConnect modal opens
3. User selects a supported wallet
4. Session metadata is established
5. All contract calls require explicit wallet approval

This setup exposes wallet session metadata and emits WalletConnect events that can be externally observed.

---

## Smart Contract Overview

The payroll logic is implemented in a Clarity smart contract.

Core functions include:
- create-stream: initialize a new salary stream
- withdraw: withdraw earned salary
- fund-stream: add funds to an existing stream
- cancel-stream: terminate a salary stream

Each stream tracks:
- Employer address
- Employee address
- Rate per block
- Last withdrawal block
- Remaining balance
- Stream status

All state changes are recorded on-chain and can be indexed externally.

---

## Project Structure

stackpay/
- app/          Next.js frontend
- components/   UI components
- lib/          Network and contract configuration
- contracts/    Clarity smart contracts
- public/       Static assets
- README.md

---

## Installation and Local Development

Install dependencies and start the development server:

npm install  
npm run dev

The application will be available at http://localhost:3000

---

## Deployment

- Frontend can be deployed on Vercel or Netlify
- Smart contracts are deployed using Clarinet or the Stacks CLI
- WalletConnect works automatically in development and production environments

---

## Observability and Indexing

StackPay is designed to be easily observable through:
- Wallet connection metadata
- WalletConnect session events
- On-chain contract calls
- Stream creation and withdrawal transactions

This enables reliable detection of wallet integrations and payroll activity.

---

## Security

- No private keys are stored
- Funds are held entirely in smart contracts
- Explicit wallet approvals are required for all actions
- Deterministic Clarity execution ensures predictable behavior

---

## Future Enhancements

- SIP-010 token salary streams
- DAO payroll modules
- Vesting cliffs and schedules
- Payroll analytics dashboard
- Notification hooks for withdrawals

---

## License

MIT License
