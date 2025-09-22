import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { AiAdvisor } from './components/AiAdvisor';
import { MarketIntel } from './components/MarketIntel';
import { AddAssetModal } from './components/AddAssetModal';
import { ChartPieIcon, ChatBubbleIcon, WalletIcon, NewspaperIcon } from './components/icons';
import type { Asset } from './types';

type View = 'dashboard' | 'advisor' | 'market';

const App: React.FC = () => {
  const [assets, setAssets] = useState<Asset[]>(() => {
    try {
      const savedAssets = localStorage.getItem('portfolioAssets');
      return savedAssets ? JSON.parse(savedAssets) : [];
    } catch (error) {
      console.error("Failed to parse assets from localStorage", error);
      return [];
    }
  });

  const [activeView, setActiveView] = useState<View>('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('portfolioAssets', JSON.stringify(assets));
    } catch (error) {
      console.error("Failed to save assets to localStorage", error);
    }
  }, [assets]);

  const handleAddAsset = (newAsset: Omit<Asset, 'id'>) => {
    setAssets(prevAssets => [...prevAssets, { ...newAsset, id: crypto.randomUUID() }]);
    setIsModalOpen(false);
  };
  
  const handleDeleteAsset = (assetId: string) => {
    setAssets(prevAssets => prevAssets.filter(asset => asset.id !== assetId));
  };

  const NavButton = ({ view, label, icon, isSidebar }: { view: View, label: string, icon: React.ReactNode, isSidebar?: boolean }) => (
    <button
      onClick={() => setActiveView(view)}
      className={`
        ${isSidebar 
          ? 'flex items-center w-full p-3 text-sm rounded-lg' 
          : 'flex flex-col items-center justify-center w-full py-2 text-xs'
        }
        transition-colors duration-200 
        ${activeView === view 
          ? (isSidebar ? 'bg-brand-accent text-white' : 'text-brand-accent')
          : 'text-brand-text-secondary hover:bg-brand-border hover:text-brand-text-primary'
        }
      `}
    >
      {icon}
      <span className={isSidebar ? 'ml-3' : 'mt-1'}>{label}</span>
    </button>
  );

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard assets={assets} onAddAssetClick={() => setIsModalOpen(true)} onDeleteAsset={handleDeleteAsset} />;
      case 'advisor':
        return <AiAdvisor />;
      case 'market':
        return <MarketIntel />;
      default:
        return <Dashboard assets={assets} onAddAssetClick={() => setIsModalOpen(true)} onDeleteAsset={handleDeleteAsset} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-primary text-brand-text-primary font-sans flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-brand-secondary border-r border-brand-border flex-shrink-0">
        <div className="p-4 border-b border-brand-border flex items-center gap-3 h-16">
          <WalletIcon className="w-8 h-8 text-brand-accent"/>
          <h1 className="text-xl font-bold">Gemini Finans</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
            <NavButton view="dashboard" label="Gösterge Paneli" icon={<ChartPieIcon className="w-6 h-6"/>} isSidebar />
            <NavButton view="market" label="Piyasa Analizi" icon={<NewspaperIcon className="w-6 h-6"/>} isSidebar />
            <NavButton view="advisor" label="Yapay Zeka Danışman" icon={<ChatBubbleIcon className="w-6 h-6"/>} isSidebar />
        </nav>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden bg-brand-secondary border-b border-brand-border p-4 flex items-center gap-3 flex-shrink-0 h-16">
        <WalletIcon className="w-8 h-8 text-brand-accent"/>
        <h1 className="text-xl font-bold">Gemini Finansal Danışman</h1>
      </header>

      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
            {renderContent()}
        </main>
        
        {/* Mobile Footer Navigation */}
        <footer className="bg-brand-secondary border-t border-brand-border md:hidden flex-shrink-0">
          <nav className="flex justify-around items-center">
              <NavButton view="dashboard" label="Panel" icon={<ChartPieIcon className="w-6 h-6"/>} />
              <NavButton view="market" label="Piyasa" icon={<NewspaperIcon className="w-6 h-6"/>} />
              <NavButton view="advisor" label="Danışman" icon={<ChatBubbleIcon className="w-6 h-6"/>} />
          </nav>
        </footer>
      </div>
      
      <AddAssetModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddAsset={handleAddAsset}
      />
    </div>
  );
};

export default App;