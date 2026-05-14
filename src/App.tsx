import React, { useState } from 'react';
import { View } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './views/Dashboard';
import Orders from './views/Orders';
import Stockroom from './views/Stockroom';
import Analytics from './views/Analytics';
import LiveDrops from './views/LiveDrops';
import Customers from './views/Customers';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeView, setActiveView] = useState<View>(View.OVERVIEW);

  const renderView = () => {
    switch (activeView) {
      case View.OVERVIEW:
        return <Dashboard />;
      case View.ORDERS:
        return <Orders />;
      case View.STOCKROOM:
        return <Stockroom />;
      case View.ANALYTICS:
        return <Analytics />;
      case View.LIVE_DROPS:
        return <LiveDrops />;
      case View.CUSTOMERS:
        return <Customers />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-surface">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header activeView={activeView} onViewChange={setActiveView} />
        
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-background">
          <div className="max-w-[1600px] mx-auto p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Mobile Nav Overlay (simplified) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-4 bg-surface-container-low border-t border-white/5 shadow-2xl rounded-t-2xl">
        {[
           { id: View.OVERVIEW, icon: 'Home' },
           { id: View.STOCKROOM, icon: 'Package' },
           { id: View.LIVE_DROPS, icon: 'Zap' },
           { id: View.ORDERS, icon: 'ShoppingCart' }
        ].map((item) => (
          <button 
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`p-2 transition-all ${activeView === item.id ? 'text-primary scale-110' : 'text-on-surface-variant opacity-60'}`}
          >
            <div className="h-6 w-6 rounded-lg bg-surface-container flex items-center justify-center">
              {/* Using simple dots for mobile icons to keep it clean for now */}
              <div className={`h-1.5 w-1.5 rounded-full ${activeView === item.id ? 'bg-primary' : 'bg-on-surface-variant'}`} />
            </div>
          </button>
        ))}
      </nav>
    </div>
  );
}
