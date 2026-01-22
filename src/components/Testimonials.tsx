'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  { name: "Rahul S.", brand: "Truefitt & Hill", text: "Revenue increased by 40% in just 2 months. The automated scheduling is a godsend." },
  { name: "Anjali M.", brand: "Enrich Salons", text: "Finally, software that looks as good as our salons. The customer app is seamless." },
  { name: "Vikram R.", brand: "Looks Salon", text: "My staff loves the commission tracking. It's completely transparent and saves me hours." },
  { name: "Sarah J.", brand: "Toni & Guy", text: "The 'No-Show' protection feature alone saved us ₹50k last month." },
  { name: "Arjun K.", brand: "Geetanjali", text: "ClassicCut is the Apple of salon software. Fast, beautiful, and just works." },
];

export const Testimonials = () => {
  return (
    <section className="py-24 bg-[#191D2B] overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white metallic-text mb-4">Trusted by the Best</h2>
        <p className="text-slate-400">Join 5,000+ elite brands upgrading their infrastructure.</p>
      </div>

      {/* Infinite Marquee Wrapper */}
      <div className="relative w-full overflow-hidden mask-gradient-x">
        <div className="flex gap-6 w-max animate-marquee hover:pause">
          {[...REVIEWS, ...REVIEWS, ...REVIEWS].map((review, i) => (
            <div 
              key={i} 
              className="w-[350px] p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-[#D4AF37]/50 transition-colors cursor-default group"
            >
              <Quote className="text-[#D4AF37] mb-4 opacity-50 group-hover:opacity-100 transition-opacity" size={24} />
              <p className="text-slate-300 mb-6 leading-relaxed">"{review.text}"</p>
              
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-white">{review.name}</div>
                  <div className="text-xs text-[#D4AF37] uppercase tracking-wider">{review.brand}</div>
                </div>
                <div className="flex text-[#D4AF37]">
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Add this style to globals.css for the animation if needed, or use Tailwind config */}
      <style jsx>{`
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .hover\\:pause:hover {
          animation-play-state: paused;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </section>
  );
};