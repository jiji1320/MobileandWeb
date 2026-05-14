import React from 'react';
import { 
  BarChart3, 
  Flame, 
  Package2, 
  LayoutDashboard, 
  PlusCircle,
  Bolt
} from 'lucide-react';
import { View } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface SidebarProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

export default function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const navItems = [
    { id: View.OVERVIEW, label: 'Overview', icon: LayoutDashboard },
    { id: View.LIVE_DROPS, label: 'Live Drops', icon: Flame },
    { id: View.STOCKROOM, label: 'Stockroom', icon: Package2 },
    { id: View.ANALYTICS, label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <aside className="hidden md:flex flex-col h-full w-64 bg-surface-container-lowest border-r border-outline-variant/10 p-6 gap-2 shrink-0">
      <div className="flex items-center gap-3 mb-10 px-1">
        <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center">
          <Bolt className="text-on-primary-container h-6 w-6 fill-current" />
        </div>
        <div>
          <h2 className="text-2xl font-display text-primary tracking-tight leading-none uppercase">OPERATIONS</h2>
          <p className="text-xs font-sans text-on-surface-variant/60">v2.4.0</p>
        </div>
      </div>

      <nav className="flex-grow space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all group",
              activeView === item.id 
                ? "bg-primary-container text-on-primary-container font-bold shadow-lg shadow-primary-container/10" 
                : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
            )}
          >
            <item.icon className={cn("h-5 w-5", activeView === item.id ? "fill-current" : "")} />
            <span className="text-sm font-semibold tracking-wide uppercase">{item.label}</span>
          </button>
        ))}
      </nav>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-auto bg-primary-container text-on-primary-container font-display text-2xl py-4 rounded-xl shadow-lg shadow-primary-container/20 flex items-center justify-center gap-2"
      >
        <PlusCircle className="h-6 w-6" />
        NEW DROP
      </motion.button>
    </aside>
  );
}
