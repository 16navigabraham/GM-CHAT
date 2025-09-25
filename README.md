# Web3 Wallet Connector

This is a Next.js application that allows users to connect their Web3 wallets using WalletConnect.

## Getting Started

First, you need to set up your environment variables. Copy the `.env.local.example` file to a new file named `.env.local`:

```bash
cp .env.local.example .env.local
```

Next, open `.env.local` and add your WalletConnect Project ID. You can get one from [WalletConnect Cloud](https://cloud.walletconnect.com/).

```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID="YOUR_WALLETCONNECT_PROJECT_ID"
```

Then, install the dependencies:

```bash
npm install
```

Finally, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.
