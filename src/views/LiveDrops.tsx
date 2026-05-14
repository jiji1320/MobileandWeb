import React from 'react';
import { ShoppingBasket, Clock, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function LiveDrops() {
  const drops = [
    { name: 'Jordan 4 Retro "Thunder"', time: 'Live in 04:22:10', stock: '250 units', color: 'bg-primary' },
    { name: 'Yeezy Slide "Onyx"', time: 'Live in 12:45:00', stock: '1,000 units', color: 'bg-surface-container-high' },
    { name: 'Dunk Low "Panda"', time: 'Live in 24:00:00', stock: 'Locked', color: 'bg-surface-container-high' },
  ];

  return (
    <div className="space-y-10 animate-in slide-in-from-top-8 duration-500">
      <div>
        <h2 className="text-7xl font-display text-on-surface uppercase leading-none">LIVE DROPS</h2>
        <p className="text-xl text-on-surface-variant font-sans mt-2">Upcoming hype releases and exclusive inventory windows.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {drops.map((drop, i) => (
          <motion.div 
            key={drop.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant/10 flex flex-col items-center text-center group"
          >
            <div className={`w-20 h-20 rounded-full ${i === 0 ? 'bg-primary-container' : 'bg-surface-container-high'} flex items-center justify-center mb-6 shadow-xl`}>
              <Zap className={`h-10 w-10 ${i === 0 ? 'text-on-primary-container' : 'text-on-surface-variant'}`} />
            </div>
            <h3 className="text-4xl font-display text-on-surface mb-2">{drop.name}</h3>
            <p className="text-primary font-bold text-lg mb-6 flex items-center gap-2">
              <Clock className="h-5 w-5" />
              {drop.time}
            </p>
            <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden mb-8">
              <div className={`h-full ${i === 0 ? 'w-3/4 bg-primary' : 'w-0 bg-outline-variant'}`}></div>
            </div>
            <div className="flex justify-between w-full mb-8">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Allocation</span>
              <span className="text-sm font-bold text-on-surface">{drop.stock}</span>
            </div>
            <button className="w-full py-4 bg-surface-container-highest hover:bg-primary hover:text-on-primary rounded-xl font-bold text-sm transition-all uppercase tracking-widest">
              Set Reminder
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
