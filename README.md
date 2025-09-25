# GM-CHAT

This is a Next.js application that allows users to connect their Web3 wallets using WalletConnect and say "GM".

## Getting Started

First, you need to set up your environment variables. You'll need to create a `.env.local` file in the root of your project and add the following variables.

You can get your WalletConnect Project ID from [WalletConnect Cloud](https://cloud.walletconnect.com/).

You can get your Alchemy API Key from [Alchemy](https://www.alchemy.com/).

You can find your Firebase project's configuration in the Firebase console. Go to **Project Settings** > **General** > **Your apps** > **SDK setup and configuration**, and select **Config**.

```
# WalletConnect
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID="YOUR_WALLETCONNECT_PROJECT_ID"

# Alchemy
NEXT_PUBLIC_ALCHEMY_API_KEY="YOUR_ALCHEMY_API_KEY"

# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_FIREBASE_API_KEY"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_FIREBASE_AUTH_DOMAIN"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_FIREBASE_PROJECT_ID"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_FIREBASE_STORAGE_BUCKET"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_FIREBASE_MESSAGING_SENDER_ID"
NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_FIREBASE_APP_ID"
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID="YOUR_FIREBASE_MEASUREMENT_ID"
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
