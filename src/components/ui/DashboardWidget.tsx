'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Calendar, ArrowUpRight, Activity } from 'lucide-react';

export const DashboardWidget = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
      className="w-[360px] bg-[#0f111a] border border-[#2a2e3d] rounded-[2rem] p-6 shadow-2xl relative overflow-hidden group"
    >
      {/* --- AMBIENT GLOW EFFECTS --- */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#D4AF37]/20 blur-[60px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#D4AF37]/5 to-transparent pointer-events-none" />

      {/* --- HEADER --- */}
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div>
          <h3 className="text-white font-semibold text-lg">Store Pulse</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">Live Analytics</span>
          </div>
        </div>
        <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/20 p-2 rounded-lg text-[#D4AF37]">
          <Activity size={18} />
        </div>
      </div>

      {/* --- METRICS GRID (4-UP) --- */}
      <div className="grid grid-cols-2 gap-3 mb-6 relative z-10">
        <MetricCard 
          label="Total Revenue" 
          value="₹ 8.4L" 
          trend="+12%" 
          icon={<DollarSign size={14} />} 
          delay={0.1}
        />
        <MetricCard 
          label="Appointments" 
          value="142" 
          trend="+5%" 
          icon={<Calendar size={14} />} 
          delay={0.2}
        />
        <MetricCard 
          label="Avg. Ticket" 
          value="₹ 850" 
          trend="+2.4%" 
          icon={<TrendingUp size={14} />} 
          delay={0.3}
        />
        <MetricCard 
          label="Active Staff" 
          value="8/12" 
          trend="High" 
          icon={<Users size={14} />} 
          delay={0.4}
        />
      </div>

      {/* --- CHART SECTION --- */}
      <div className="relative z-10">
        <div className="flex justify-between items-end mb-2">
          <div className="text-xs text-slate-500 font-medium">Real-time Traffic</div>
          <div className="text-xs text-[#D4AF37] font-bold">+24% vs last hr</div>
        </div>
        
        <div className="relative h-16 w-full">
          {/* Scanner Line Animation */}
          <motion.div 
            animate={{ left: ["0%", "100%", "0%"] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent z-20 opacity-50 shadow-[0_0_10px_#D4AF37]"
          />

          <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible preserve-3d">
            {/* The Line */}
            <motion.path 
              d="M0 35 C 10 35, 15 20, 25 25 C 35 30, 40 10, 50 15 C 60 20, 70 5, 80 10 C 90 15, 95 0, 100 5"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              filter="drop-shadow(0px 0px 4px rgba(212, 175, 55, 0.5))"
            />
            
            {/* The Gradient Fill */}
            <motion.path 
               d="M0 35 C 10 35, 15 20, 25 25 C 35 30, 40 10, 50 15 C 60 20, 70 5, 80 10 C 90 15, 95 0, 100 5 L 100 40 L 0 40 Z"
               fill="url(#goldGradient)"
               opacity="0.2"
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 0.2 }}
               transition={{ duration: 1, delay: 0.5 }}
            />
            <defs>
              <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D4AF37"/>
                <stop offset="100%" stopColor="transparent"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* --- STAFF OVERLAY (Bottom) --- */}
      <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center relative z-10">
         <div className="flex -space-x-2">
            {[1,2,3].map((_,i) => (
                <div key={i} className="w-6 h-6 rounded-full bg-slate-700 border border-[#0f111a] flex items-center justify-center text-[8px] text-white font-bold">
                    {String.fromCharCode(65+i)}
                </div>
            ))}
            <div className="w-6 h-6 rounded-full bg-[#2a2e3d] border border-[#0f111a] flex items-center justify-center text-[8px] text-slate-300">
                +4
            </div>
         </div>
         <div className="text-[10px] text-slate-500">Top stylists active</div>
      </div>

    </motion.div>
  );
};

// --- SUB-COMPONENT: METRIC CARD ---
// --- SUB-COMPONENT: METRIC CARD ---
// FIX: Defined explicit types instead of 'any'
interface MetricCardProps {
  label: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
  delay: number;
}

const MetricCard = ({ label, value, trend, icon, delay }: MetricCardProps) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.3 }}
    className="bg-white/5 border border-white/5 rounded-xl p-3 hover:bg-white/10 transition-colors group/card"
  >
    <div className="flex justify-between items-start mb-2">
      <div className="text-slate-500 group-hover/card:text-[#D4AF37] transition-colors">{icon}</div>
      <div className="flex items-center text-[10px] text-green-400 gap-0.5 bg-green-400/10 px-1.5 py-0.5 rounded">
        {trend} <ArrowUpRight size={10} />
      </div>
    </div>
    <div className="text-xs text-slate-400 mb-0.5">{label}</div>
    <div className="text-sm font-bold text-white tracking-tight">{value}</div>
  </motion.div>
);