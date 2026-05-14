import React from 'react';
import { MOCK_CUSTOMERS } from '../constants';
import { User, Mail, DollarSign, Calendar, MoreVertical } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Customers() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div>
        <h2 className="text-7xl font-display text-on-surface uppercase leading-none">CUSTOMER DATABASE</h2>
        <p className="text-xl text-on-surface-variant font-sans mt-2">Manage customer profiles, tiers, and multi-channel engagement status.</p>
      </div>

      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/10 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-surface-container-high/50 border-b border-outline-variant/10 uppercase tracking-widest text-[10px] font-black text-on-surface-variant">
              <tr>
                <th className="px-8 py-6">User Profile</th>
                <th className="px-8 py-6">Engagement</th>
                <th className="px-8 py-6">Tier</th>
                <th className="px-8 py-6">LTV</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              {MOCK_CUSTOMERS.map((customer) => (
                <tr key={customer.id} className="hover:bg-surface-container-high/30 transition-all cursor-pointer">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-surface-container-highest border border-outline-variant/20 flex items-center justify-center font-display text-2xl text-primary">
                        {customer.avatar ? <img src={customer.avatar} className="w-full h-full object-cover" /> : customer.initials}
                      </div>
                      <div>
                        <p className="text-base font-bold text-on-surface">{customer.name}</p>
                        <p className="text-xs text-on-surface-variant">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-on-surface uppercase tracking-wide">{customer.ordersCount} Total Orders</p>
                      <p className="text-[10px] text-on-surface-variant font-medium">Last seen {customer.lastPurchase}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "px-3 py-1 rounded-lg text-[10px] font-black tracking-widest border",
                      customer.status === 'VVIP' && "bg-primary/20 text-primary border-primary/30",
                      customer.status === 'Loyal' && "bg-tertiary-container/10 text-tertiary border-tertiary/20",
                      customer.status === 'Active' && "bg-green-500/10 text-green-500 border-green-500/20",
                    )}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-2xl font-display text-primary">${customer.ltv.toLocaleString()}</p>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 text-on-surface-variant hover:text-white transition-colors">
                      <MoreVertical className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
