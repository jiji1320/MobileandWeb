import React from 'react';
import { Plus, Edit2, PlusSquare, MoreHorizontal } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function Stockroom() {
  return (
    <div className="space-y-10 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-2 block">Central Stock Management</span>
          <h2 className="text-7xl font-display text-on-surface tracking-tight uppercase leading-none">STOCKROOM CATALOG</h2>
          <p className="text-lg text-on-surface-variant font-sans mt-2">Managing 432 active SKUs across 4 regional warehouses.</p>
        </div>
        <button className="flex items-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-xl font-bold text-sm shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
          <Plus className="h-5 w-5 stroke-[3]" />
          ADD NEW PRODUCT
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Inventory Value', value: '$1.2M', trend: '+12.5% this month', color: 'text-primary' },
          { label: 'Low Stock Alerts', value: '18', trend: 'Needs immediate reorder', color: 'text-primary' },
          { label: 'Average Turn Rate', value: '4.2', trend: 'Days until sold out', color: 'text-on-surface' },
          { label: 'Upcoming Drops', value: '5', trend: 'Releasing in 72 hours', color: 'text-tertiary' },
        ].map((stat, i) => (
          <div key={stat.label} className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
            <p className="text-on-surface-variant font-bold text-xs uppercase tracking-widest leading-none mb-4">{stat.label}</p>
            <h3 className={cn("text-5xl font-display truncate", stat.color)}>{stat.value}</h3>
            <p className={cn("text-[10px] font-bold uppercase tracking-wider mt-2", stat.trend.includes('+') ? 'text-primary' : 'text-on-surface-variant opacity-60')}>{stat.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        {MOCK_PRODUCTS.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface-container p-6 rounded-2xl border border-outline-variant/10 relative group transition-all hover:border-primary/40 flex flex-col h-full"
          >
            {product.tag && (
              <div className="absolute top-6 right-6 z-10">
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold border",
                  product.tag === 'HYPE RELEASE' && "bg-primary/20 text-primary border-primary/30",
                  product.tag === 'LOW STOCK' && "bg-primary-container/20 text-primary-container border-primary-container/30",
                  product.tag === 'RESTOCK' && "bg-tertiary/20 text-tertiary border-tertiary/30",
                )}>
                  {product.tag}
                </span>
              </div>
            )}
            
            <div className="aspect-[4/3] bg-surface-container-low rounded-xl overflow-hidden mb-6 flex items-center justify-center p-6 group">
              <img 
                src={product.image} 
                className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500" 
                alt={product.name} 
              />
            </div>
            
            <div className="flex-grow space-y-4">
              <p className="text-primary font-bold text-[10px] uppercase tracking-[0.2em]">{product.brand}</p>
              <h4 className="text-4xl font-display text-on-surface leading-none">{product.name}</h4>
              
              <div className="flex justify-between items-center py-4 border-y border-outline-variant/10">
                <div>
                  <p className="text-on-surface-variant text-[10px] font-bold uppercase mb-1">Price</p>
                  <div className="flex items-center gap-1.5">
                    <span className="text-3xl font-display text-on-surface">${product.price.toLocaleString()}</span>
                    <button className="p-1 hover:bg-surface-container-high rounded text-tertiary"><Edit2 className="h-4 w-4" /></button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-on-surface-variant text-[10px] font-bold uppercase mb-1">Stock</p>
                  <div className="flex items-center gap-1.5 justify-end">
                    <span className={cn("text-3xl font-display", product.stock < 5 ? "text-primary-container" : "text-on-surface")}>
                      {product.stock}
                    </span>
                    <button className="p-1 hover:bg-surface-container-high rounded text-tertiary"><PlusSquare className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 flex gap-4">
                <button className="flex-grow bg-surface-container-high hover:bg-surface-container-highest text-on-surface py-3 rounded-lg font-bold text-xs transition-all uppercase tracking-widest">
                  View Analytics
                </button>
                <button className="p-3 bg-surface-container-high hover:bg-primary-container hover:text-on-primary-container rounded-lg transition-all">
                  <MoreHorizontal className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
