import React from 'react';
import { MoreVertical, Filter, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import { MOCK_ORDERS } from '../constants';
import { cn } from '../lib/utils';

export default function Orders() {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-7xl font-display text-on-surface tracking-tight uppercase leading-none">ORDER MANAGEMENT</h2>
        <p className="text-xl text-on-surface-variant font-sans max-w-2xl mt-4">
          Monitor real-time shoe drops, manage logistics, and oversee customer fulfillment cycles across the global marketplace.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/10 shadow-xl">
        <div className="flex flex-wrap gap-3 items-center w-full lg:w-auto">
          <div className="relative w-full sm:w-auto">
            <select className="appearance-none bg-surface-container-high border-none rounded-xl px-6 py-3.5 pr-12 text-sm font-bold text-on-surface focus:ring-2 focus:ring-primary w-full cursor-pointer">
              <option>All Statuses</option>
              <option>Pending</option>
              <option>Shipped</option>
              <option>Delivered</option>
            </select>
          </div>
          <div className="relative w-full sm:w-auto">
            <input 
              type="date" 
              className="bg-surface-container-high border-none rounded-xl px-6 py-3.5 text-sm font-bold text-on-surface focus:ring-2 focus:ring-primary w-full"
            />
          </div>
          <button className="bg-surface-container-high text-on-surface px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-surface-container-highest transition-all flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Advanced
          </button>
        </div>
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <button className="flex-1 lg:flex-none border-2 border-outline-variant/30 text-on-surface font-bold text-sm px-8 py-3.5 rounded-xl hover:border-primary transition-all">
            Export CSV
          </button>
          <button className="flex-1 lg:flex-none bg-primary-container text-on-primary-container font-bold text-sm px-8 py-3.5 rounded-xl hover:shadow-[0_0_20px_rgba(255,95,31,0.3)] transition-all">
            Process Batch
          </button>
        </div>
      </div>

      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high/50 border-b border-outline-variant/10">
                <th className="px-8 py-6 text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em]">Order ID</th>
                <th className="px-8 py-6 text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em]">Customer</th>
                <th className="px-8 py-6 text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em]">Product</th>
                <th className="px-8 py-6 text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em]">Date</th>
                <th className="px-8 py-6 text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em] text-right">Price</th>
                <th className="px-8 py-6 text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em] text-center">Status</th>
                <th className="px-8 py-6 text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em] text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {MOCK_ORDERS.map((order) => (
                <tr key={order.id} className="hover:bg-surface-container-high/30 transition-colors group">
                  <td className="px-8 py-6 text-sm font-bold text-primary">{order.id}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary font-display text-lg">
                        {order.customer.avatar ? <img src={order.customer.avatar} className="rounded-full" /> : order.customer.initials}
                      </div>
                      <span className="text-on-surface font-semibold">{order.customer.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-surface-container-high rounded-xl p-1 shrink-0">
                        <img src={order.product.image} className="w-full h-full object-cover rounded-lg" alt={order.product.name} />
                      </div>
                      <div>
                        <p className="text-on-surface font-bold mb-1 leading-none">{order.product.name}</p>
                        <p className="text-xs text-on-surface-variant font-medium">Size: {order.product.size}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm text-on-surface-variant font-medium">{order.date}</td>
                  <td className="px-8 py-6 text-2xl font-display text-on-surface text-right">${order.price.toFixed(2)}</td>
                  <td className="px-8 py-6 text-center">
                    <span className={cn(
                      "px-4 py-1.5 rounded-full text-xs font-bold",
                      order.status === 'Pending' && "bg-primary/10 text-primary border border-primary/20",
                      order.status === 'Shipped' && "bg-tertiary-container/20 text-tertiary border border-tertiary/20",
                      order.status === 'Delivered' && "bg-green-500/10 text-green-500 border border-green-500/20",
                    )}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-on-surface-variant hover:text-primary transition-colors p-2">
                      <MoreVertical className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="px-8 py-6 bg-surface-container border-t border-outline-variant/10 flex items-center justify-between">
          <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Showing 1-4 of 4,293 orders</span>
          <div className="flex gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-high border border-outline-variant/10 text-on-surface hover:border-primary transition-all">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary text-on-primary font-bold shadow-lg">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-high border border-outline-variant/10 text-on-surface hover:bg-surface-container-highest transition-all">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-high border border-outline-variant/10 text-on-surface hover:bg-surface-container-highest transition-all">3</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-high border border-outline-variant/10 text-on-surface hover:border-primary transition-all">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
