import React from 'react';
import { 
  ShoppingBasket, 
  Clock, 
  Truck, 
  TrendingUp,
  AlertTriangle,
  MoveRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { SALES_DATA } from '../constants';

const stats = [
  { label: 'Total Orders', value: '1,284', trend: '+12.5%', icon: ShoppingBasket, color: 'text-primary' },
  { label: 'Pending', value: '156', trend: '42 Avg/day', icon: Clock, color: 'text-tertiary' },
  { label: 'Shipped', value: '1,082', trend: '98% Success', icon: Truck, color: 'text-green-500' },
  { label: 'Net Revenue', value: '$342,120', trend: 'Trending Up', icon: TrendingUp, color: 'text-primary-container', highlight: true },
];

export default function Dashboard() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-5xl font-display text-on-surface tracking-wide uppercase">COMMAND CENTER</h2>
          <p className="text-lg text-on-surface-variant font-sans">Real-time performance metrics for Q3 Inventory</p>
        </div>
        <div className="flex bg-surface-container-high px-4 py-2 rounded-lg gap-3 items-center">
          <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></span>
          <span className="text-sm font-bold text-on-surface uppercase tracking-widest">Live Monitoring</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={stat.highlight 
              ? "bg-primary-container p-6 rounded-2xl border border-primary/20 shadow-xl shadow-primary-container/10" 
              : "bg-surface-container-low p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group"
            }
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${stat.highlight ? 'bg-black/20' : 'bg-surface-container-high'}`}>
                <stat.icon className={`h-6 w-6 ${stat.highlight ? 'text-on-primary-container' : Array.isArray(stat.color) ? 'text-primary' : stat.color}`} />
              </div>
              <span className={`text-xs font-bold ${stat.highlight ? 'text-on-primary-container opacity-80' : stat.color}`}>{stat.trend}</span>
            </div>
            <p className={`text-xs font-bold uppercase tracking-[0.2em] mb-1 ${stat.highlight ? 'text-on-primary-container/70' : 'text-on-surface-variant'}`}>{stat.label}</p>
            <h3 className={`text-5xl font-display ${stat.highlight ? 'text-on-primary-container' : 'text-on-surface'}`}>{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-surface-container-low rounded-2xl p-8 border border-white/5 relative group shrink-0 min-h-[400px]">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-3xl font-display uppercase tracking-tight">SALES TRENDS</h3>
            <select className="bg-surface-container-highest border-none rounded-lg text-xs font-bold px-4 py-2 focus:ring-0">
              <option>Last 30 Days</option>
              <option>Last 6 Months</option>
            </select>
          </div>
          
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="100%">
                    <stop offset="5%" stopColor="#ffb59c" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ffb59c" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#e3bfb3', fontSize: 10, fontWeight: 'bold' }} 
                  dy={10}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1c1b1b', border: '1px solid #353534', borderRadius: '12px' }}
                  itemStyle={{ color: '#ffb59c' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#ffb59c" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface-container-low rounded-2xl p-8 border border-white/5 flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <AlertTriangle className="text-primary h-6 w-6 stroke-[2.5]" />
            <h3 className="text-3xl font-display uppercase tracking-tight">STOCK ALERTS</h3>
          </div>
          
          <div className="space-y-4 flex-grow">
            {[
              { id: 1, name: "Air Max 270 'Volt'", status: "Only 2 units remaining", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=100", critical: true },
              { id: 2, name: "Retro High OG 'Shadow'", status: "Out of Stock: US 9, 10", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=100", critical: true },
              { id: 3, name: "Ultraboost 5.0 Triple", status: "Low Stock: 5 units", img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=100", critical: false }
            ].map((alert) => (
              <div key={alert.id} className={`flex items-center gap-4 p-4 rounded-xl border-l-[4px] bg-surface-container-highest ${alert.critical ? 'border-primary' : 'border-tertiary'}`}>
                <img src={alert.img} className="w-12 h-12 rounded-lg object-cover bg-surface" alt={alert.name} />
                <div className="flex-grow overflow-hidden">
                  <p className="text-sm font-bold text-on-surface truncate">{alert.name}</p>
                  <p className={`text-xs ${alert.critical ? 'text-primary' : 'text-tertiary'}`}>{alert.status}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="mt-8 w-full py-4 border-2 border-outline-variant/30 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-surface-container-highest transition-all">
            View Inventory Report
          </button>
        </div>
      </div>
    </div>
  );
}
