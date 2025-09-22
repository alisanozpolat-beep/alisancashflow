import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { AiAdvisor } from './components/AiAdvisor';
import { ChartPieIcon, ChatBubbleIcon, WalletIcon } from './components/icons';
import type { Asset } from './types';
import { AssetType } from './types';

const mockAssets: Asset[] = [
  { id: '1', ticker: 'AAPL', name: 'Apple Inc.', type: AssetType.Stock, quantity: 10, avgPrice: 150.25, currentPrice: 172.50 },
  { id: '2', ticker: 'BTC', name: 'Bitcoin', type: AssetType.Crypto, quantity: 0.5, avgPrice: 45000, currentPrice: 62000 },
  { id: '3', ticker: 'VOO', name: 'Vanguard S&P 500 ETF', type: AssetType.ETF, quantity: 20, avgPrice: 380.50, currentPrice: 410.75 },
  { id: '4', ticker: 'TSLA', name: 'Tesla, Inc.', type: AssetType.Stock, quantity: 15, avgPrice: 220.00, currentPrice: 180.45 },
  { id: '5', ticker: 'ETH', name: 'Ethereum', type: AssetType.Crypto, quantity: 5, avgPrice: 2200.00, currentPrice: 3100.00 },
  { id: '6', ticker: 'XAU', name: 'Gold Spot', type: AssetType.Commodity, quantity: 10, avgPrice: 1850.75, currentPrice: 2355.50 },
];

type View = 'dashboard' | 'advisor';

const App: React.FC = () => {
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [activeView, setActiveView] = useState<View>('dashboard');

  const NavButton = ({ view, label, icon }: { view: View, label: string, icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveView(view)}
      className={`flex flex-col items-center justify-center w-full py-2 text-xs transition-colors duration-200 ${
        activeView === view ? 'text-brand-accent' : 'text-brand-text-secondary hover:text-brand-text-primary'
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-brand-primary text-brand-text-primary font-sans flex flex-col">
      <header className="bg-brand-secondary border-b border-brand-border p-4 flex items-center gap-3">
        <WalletIcon className="w-8 h-8 text-brand-accent"/>
        <h1 className="text-xl font-bold">Gemini Financial Advisor</h1>
      </header>

      <main className="flex-1 overflow-hidden">
        <div className="h-full">
            {activeView === 'dashboard' && <Dashboard assets={assets} />}
            {activeView === 'advisor' && <AiAdvisor />}
        </div>
      </main>

      <footer className="bg-brand-secondary border-t border-brand-border md:hidden">
        <nav className="flex justify-around items-center">
            <NavButton view="dashboard" label="Dashboard" icon={<ChartPieIcon className="w-6 h-6 mb-1"/>} />
            <NavButton view="advisor" label="AI Advisor" icon={<ChatBubbleIcon className="w-6 h-6 mb-1"/>} />
        </nav>
      </footer>
    </div>
  );
};

export default App;