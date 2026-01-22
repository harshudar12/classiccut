'use client';

import { motion } from 'framer-motion';
import { Wifi, Battery, Signal, ChevronRight, Scissors, MapPin } from 'lucide-react';

export const PhoneMockup = () => {
  return (
    <div className="relative w-[300px] h-[600px] perspective-[1000px] group">
      <motion.div 
        initial={{ rotateY: -12, rotateX: 5, y: 0 }}
        animate={{ 
          y: [-10, 10, -10], // Subtle floating breathing effect
          rotateY: -12,
          rotateX: 5
        }}
        whileHover={{ 
          rotateY: 0, 
          rotateX: 0, 
          scale: 1.05,
          y: 0
        }}
        transition={{ 
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          default: { type: "spring", stiffness: 100, damping: 20 }
        }}
        className="w-full h-full bg-[#0f111a] rounded-[3.5rem] border-[8px] border-[#2a2e3d] shadow-2xl overflow-hidden relative"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* --- HARDWARE DETAILS --- */}
        
        {/* Dynamic Island / Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-7 w-28 bg-black rounded-b-2xl z-30 flex items-center justify-center">
            <div className="w-16 h-4 bg-[#0f111a]/50 rounded-full blur-[1px]" />
        </div>

        {/* Side Buttons (Volume/Power) - Absolute positioning outside border */}
        <div className="absolute top-24 -left-3 h-10 w-2 bg-[#2a2e3d] rounded-l-md" /> {/* Volume Up */}
        <div className="absolute top-36 -left-3 h-10 w-2 bg-[#2a2e3d] rounded-l-md" /> {/* Volume Down */}
        <div className="absolute top-28 -right-3 h-16 w-2 bg-[#2a2e3d] rounded-r-md" /> {/* Power */}

        {/* --- SCREEN CONTENT --- */}
        <div className="w-full h-full bg-gradient-to-b from-[#191D2B] via-[#0f111a] to-[#000000] p-5 pt-14 flex flex-col gap-5 relative z-10">
          
          {/* Status Bar */}
          <div className="absolute top-4 left-6 right-6 flex justify-between items-center text-white text-[10px] font-medium z-20">
            <span>9:41</span>
            <div className="flex gap-1.5 items-center">
              <Signal size={10} />
              <Wifi size={10} />
              <Battery size={10} />
            </div>
          </div>

          {/* App Header */}
          <div className="flex justify-between items-center text-white/90 mt-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8a701e] flex items-center justify-center text-black font-bold text-sm shadow-lg shadow-[#D4AF37]/20">
                R
              </div>
              <div>
                <div className="text-xs text-slate-400">Welcome back</div>
                <div className="text-sm font-semibold">Rahul Sharma</div>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <Scissors size={14} className="text-[#D4AF37]" />
            </div>
          </div>

          {/* Active Appointment Card (Glass Effect) */}
          <div className="relative group/card">
            <div className="absolute inset-0 bg-[#D4AF37] blur-[20px] opacity-10 rounded-2xl group-hover/card:opacity-20 transition-opacity" />
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div>
                    <div className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-wider mb-1">Upcoming</div>
                    <div className="text-lg font-bold text-white">Classic Fade & Beard</div>
                </div>
                <div className="bg-[#D4AF37] text-black text-[10px] font-bold px-2 py-1 rounded">
                    5:00 PM
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
                <MapPin size={12} />
                <span>Truefitt & Hill, Pune</span>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2.5 bg-[#D4AF37] text-black text-xs font-bold rounded-xl shadow-lg shadow-[#D4AF37]/20 hover:bg-[#ffe082] transition-colors">
                    Start Nav
                </button>
                <button className="flex-1 py-2.5 bg-white/5 border border-white/10 text-white text-xs font-bold rounded-xl hover:bg-white/10 transition-colors">
                    Reschedule
                </button>
              </div>
            </div>
          </div>

          {/* Quick Actions / Services List */}
          <div className="flex-1 space-y-3">
            <div className="text-xs text-slate-500 font-medium uppercase tracking-wider ml-1">Rebook Service</div>
            
            {[
              { name: "Signature Haircut", price: "₹500", time: "45 min" },
              { name: "Royal Shave", price: "₹350", time: "30 min" },
              { name: "De-Tan Facial", price: "₹1200", time: "60 min" }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all cursor-pointer group/item">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#191D2B] flex items-center justify-center border border-white/5 text-slate-400 group-hover/item:text-[#D4AF37] transition-colors">
                    <Scissors size={16} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white group-hover/item:text-[#D4AF37] transition-colors">{item.name}</div>
                    <div className="text-[10px] text-slate-500">{item.time} • {item.price}</div>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-600 group-hover/item:translate-x-1 transition-transform" />
              </div>
            ))}
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full" />
          
        </div>

        {/* --- LIGHTING & REFLECTIONS --- */}
        
        {/* Glossy Top Reflection */}
        <div className="absolute top-0 right-0 w-full h-[300px] bg-gradient-to-b from-white/10 to-transparent pointer-events-none rounded-t-[3rem]" />
        
        {/* Side Highlight */}
        <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-transparent via-white/20 to-transparent opacity-50" />

      </motion.div>
    </div>
  );
};