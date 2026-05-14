import React from 'react';
import { Filter, Download, History, Circle, ExternalLink } from 'lucide-react';
import { MOCK_CUSTOMERS } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function Analytics() {
  const selectedCustomer = MOCK_CUSTOMERS[1]; // Marcus Holloway

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-7xl font-display text-on-surface uppercase leading-none">CUSTOMER INSIGHTS</h2>
          <p className="text-xl text-on-surface-variant font-sans mt-2">Deep-dive into lifetime value and purchasing behaviors.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3.5 bg-surface-container-high border border-outline-variant/10 rounded-xl text-sm font-bold hover:bg-surface-container-highest transition-all">
            <Filter className="h-4 w-4" />
            Filter Segments
          </button>
          <button className="flex items-center gap-2 px-6 py-3.5 bg-tertiary-container text-on-tertiary-container rounded-xl text-sm font-bold shadow-lg shadow-tertiary-container/20 hover:opacity-90 transition-all">
            <Download className="h-4 w-4" />
            Export CRM Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8 items-start">
        <section className="col-span-12 lg:col-span-8 bg-surface-container-low rounded-2xl border border-outline-variant/5 overflow-hidden shadow-xl">
          <div className="p-8 border-b border-outline-variant/10 flex justify-between items-center">
            <h3 className="text-3xl font-display uppercase tracking-tight">Top Performing Customers</h3>
            <span className="text-xs font-bold bg-primary/10 text-primary border border-primary/20 px-4 py-1.5 rounded-full uppercase tracking-widest">Top 1% Segment</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface-container-high/30 text-xs font-bold text-on-surface-variant border-b border-outline-variant/10 uppercase tracking-widest">
                <tr>
                  <th className="px-8 py-5">Customer</th>
                  <th className="px-8 py-5">Lifetime Value</th>
                  <th className="px-8 py-5">Orders</th>
                  <th className="px-8 py-5">Last Purchase</th>
                  <th className="px-8 py-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {MOCK_CUSTOMERS.map((customer) => (
                  <tr 
                    key={customer.id} 
                    className={cn(
                      "cursor-pointer transition-all group",
                      customer.id === selectedCustomer.id 
                        ? "bg-primary-container/10 border-l-[4px] border-primary" 
                        : "hover:bg-surface-container-high/30 border-l-[4px] border-transparent"
                    )}
                  >
                    <td className="px-8 py-6 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-outline-variant/20 bg-surface-container-highest flex items-center justify-center font-display text-2xl text-primary">
                        {customer.avatar ? <img src={customer.avatar} className="w-full h-full object-cover" /> : customer.initials}
                      </div>
                      <div>
                        <p className={cn("text-sm font-bold", customer.id === selectedCustomer.id ? "text-primary" : "text-on-surface")}>{customer.name}</p>
                        <p className="text-xs text-on-surface-variant font-medium">{customer.email}</p>
                      </div>
                    </td>
                    <td className="px-8 py-6 font-display text-2xl text-primary">${customer.ltv.toLocaleString()}</td>
                    <td className="px-8 py-6 text-sm font-bold text-on-surface-variant">{customer.ordersCount} Orders</td>
                    <td className="px-8 py-6 text-sm font-bold text-on-surface-variant">{customer.lastPurchase}</td>
                    <td className="px-8 py-6">
                      <span className={cn(
                        "text-[10px] uppercase tracking-[0.2em] font-bold px-3 py-1 rounded-full border",
                        customer.status === 'VVIP' && "bg-primary/20 text-primary border-primary/20",
                        customer.status === 'Loyal' && "bg-tertiary-container/20 text-tertiary border-tertiary/20",
                        customer.status === 'Active' && "bg-green-500/20 text-green-500 border-green-500/20",
                      )}>
                        {customer.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-6 bg-surface-container-high/20 border-t border-outline-variant/10 text-center">
            <button className="text-primary font-bold text-sm tracking-widest hover:underline uppercase">View All 12,402 Customers</button>
          </div>
        </section>

        <aside className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-surface-container-high rounded-2xl border border-outline-variant/10 p-8 shadow-2xl">
            <div className="flex items-start justify-between mb-8">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-primary-container p-0.5 shadow-xl shadow-primary/10">
                <div className="w-full h-full rounded-[14px] bg-surface-container-high overflow-hidden border border-white/10">
                  <img src={selectedCustomer.avatar} className="w-full h-full object-cover" alt={selectedCustomer.name} />
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-on-surface-variant opacity-60 uppercase tracking-widest mb-1">Membership</p>
                <p className="text-sm font-black text-tertiary tracking-widest">PLATINUM TIER</p>
              </div>
            </div>
            
            <h4 className="text-4xl font-display text-on-surface leading-tight mb-1">{selectedCustomer.name}</h4>
            <p className="text-sm text-on-surface-variant font-medium mb-8">San Francisco, CA • Member since 2021</p>
            
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="bg-surface-container p-4 rounded-xl border border-white/5">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">LTV</p>
                <p className="text-3xl font-display text-primary">${selectedCustomer.ltv.toLocaleString()}</p>
              </div>
              <div className="bg-surface-container p-4 rounded-xl border border-white/5">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-2">Returns</p>
                <p className="text-3xl font-display text-error">2%</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface">Top Categories</p>
                  <button className="text-[10px] font-bold text-primary hover:underline flex items-center gap-1 uppercase">
                    View Trends <ExternalLink className="h-3 w-3" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Retro Basketball', 'Limited Collabs', 'Running'].map(cat => (
                    <span key={cat} className="bg-surface-container-highest px-4 py-1.5 rounded-lg text-xs font-bold border border-outline-variant/10 text-on-surface-variant">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface mb-4">Preferred Brands</p>
                <div className="space-y-2">
                  {[
                    { name: 'Nike Jordan', pct: '65% of spend' },
                    { name: 'New Balance', pct: '20% of spend' }
                  ].map(brand => (
                    <div key={brand.name} className="flex items-center justify-between p-3 bg-surface-container border border-outline-variant/10 rounded-xl">
                      <span className="text-sm font-bold text-on-surface">{brand.name}</span>
                      <span className="text-[10px] font-black text-primary uppercase tracking-wider">{brand.pct}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-2xl border border-outline-variant/5 p-8 shadow-xl">
            <h4 className="text-xs font-bold text-on-surface uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
              <History className="h-4 w-4 text-primary" />
              RECENT PURCHASE HISTORY
            </h4>
            
            <div className="space-y-8 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-outline-variant/30">
              {[
                { date: 'Oct 14, 2023', item: "Air Jordan 1 Retro High '85", order: '#KHQ-9921', price: '$200.00' },
                { date: 'Aug 22, 2023', item: "New Balance 990v6 Grey", order: '#KHQ-8112', price: '$190.00' },
                { date: 'Jun 05, 2023', item: "Travis Scott x Fragment AJ1", order: '#KHQ-6554', price: '$1,250.00' }
              ].map((h, i) => (
                <div key={i} className="relative pl-10">
                  <div className={cn(
                    "absolute left-0 top-1 w-4 h-4 rounded-full border-4 border-surface bg-outline-variant",
                    i === 0 && "bg-primary ring-4 ring-primary/10"
                  )}></div>
                  <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest mb-1">{h.date}</p>
                  <p className="text-sm font-extrabold text-on-surface mb-1">{h.item}</p>
                  <p className="text-xs text-primary font-bold">{h.order} • {h.price}</p>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-8 py-4 border-2 border-primary/20 rounded-xl text-xs font-bold text-primary uppercase tracking-widest hover:bg-primary/5 transition-all">
              View Full History
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
