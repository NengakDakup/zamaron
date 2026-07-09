import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { PrivyProvider } from '@privy-io/react-auth';
import './index.css';
import App from './App.jsx';

// Privy App ID config (uses env variable VITE_PRIVY_APP_ID, defaults to mock ID for sandbox testing)
const PRIVY_APP_ID = import.meta.env.VITE_PRIVY_APP_ID || "clxxxxx-your-sandbox-app-id";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PrivyProvider
      appId={PRIVY_APP_ID}
      config={{
        loginMethods: ['wallet'],
        appearance: {
          theme: 'dark',
          accentColor: '#00f0ff',
          showWalletLoginFirst: true,
        },
        // Enable EVM support (by default) and Solana clusters
        solanaClusters: [{ name: 'mainnet-beta' }]
      }}
    >
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PrivyProvider>
  </StrictMode>,
);
