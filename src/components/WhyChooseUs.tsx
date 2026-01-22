'use client';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Globe, Trophy } from 'lucide-react';

export const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-[#191D2B] text-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 metallic-text">Why Top Brands Choose Us</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We don&apos;t just build software. We build the infrastructure for luxury grooming.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Large Span */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10"
          >
            <Globe className="w-10 h-10 text-[#D4AF37] mb-6" />
            <h3 className="text-2xl font-bold mb-4">Global Infrastructure</h3>
            <p className="text-slate-400">
              Running on edge networks ensuring 99.99% uptime. Whether you are in Pune, Dubai, or London, your booking system never sleeps.
            </p>
          </motion.div>

          {/* Card 2: Square */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-[#0f111a] border border-white/10"
          >
            <Zap className="w-10 h-10 text-[#D4AF37] mb-6" />
            <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
            <p className="text-slate-400 text-sm">Under 50ms response time for all booking queries.</p>
          </motion.div>

          {/* Card 3: Square */}
          <motion.div 
             whileHover={{ y: -5 }}
             className="p-8 rounded-3xl bg-[#0f111a] border border-white/10"
          >
            <ShieldCheck className="w-10 h-10 text-[#D4AF37] mb-6" />
            <h3 className="text-xl font-bold mb-2">Bank-Grade Security</h3>
            <p className="text-slate-400 text-sm">256-bit encryption for all customer data and payments.</p>
          </motion.div>

          {/* Card 4: Large Span */}
          <motion.div 
             whileHover={{ y: -5 }}
             className="md:col-span-2 p-8 rounded-3xl bg-gradient-to-br from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/20"
          >
            <Trophy className="w-10 h-10 text-[#D4AF37] mb-6" />
            <h3 className="text-2xl font-bold mb-4">The &quot;Gold Standard&quot; Support</h3>
            <p className="text-slate-300">
              Every partner gets a dedicated account manager. We migrate your data, train your staff, and configure your hardware—free of charge.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};