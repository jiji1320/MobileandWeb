import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';
import { View } from '../types';
import { cn } from '../lib/utils';

interface HeaderProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

export default function Header({ activeView, onViewChange }: HeaderProps) {
  return (
    <header className="flex justify-between items-center px-12 w-full h-20 bg-surface border-b border-outline-variant/10 shrink-0">
      <div className="flex items-center gap-16">
        <h1 className="text-2xl font-display text-primary tracking-tighter uppercase cursor-pointer" onClick={() => onViewChange(View.OVERVIEW)}>
          KICKS_HQ
        </h1>
        <nav className="hidden lg:flex items-center gap-8">
          {[
            { id: View.OVERVIEW, label: 'Dashboard' },
            { id: View.ORDERS, label: 'Orders' },
            { id: View.STOCKROOM, label: 'Inventory' },
            { id: View.CUSTOMERS, label: 'Customers' }
          ].map((navItem) => (
            <button
              key={navItem.id}
              onClick={() => onViewChange(navItem.id)}
              className={cn(
                "text-sm font-bold transition-all relative py-1",
                activeView === navItem.id 
                  ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary" 
                  : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              {navItem.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Global search..."
            className="bg-surface-container-low border border-outline-variant/20 rounded-full pl-12 pr-6 py-2.5 text-sm w-72 focus:outline-none focus:border-primary-container transition-all"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant/50" />
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2.5 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-surface"></span>
          </button>
          <button className="p-2.5 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors">
            <Settings className="h-5 w-5" />
          </button>
        </div>

        <div className="ml-2 h-10 w-10 rounded-full border-2 border-primary/20 overflow-hidden cursor-pointer">
          <img 
            src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?auto=format&fit=crop&q=80&w=100" 
            alt="Profile" 
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
