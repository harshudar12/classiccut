'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Mail, Phone, MapPin } from 'lucide-react';

// ... (Keep the FAQS array as is) ...
const FAQS = [
  {
    question: "How does the '0% Fees' offer work?",
    answer: "We believe in partnership, not predation. You keep 100% of your revenue until December 2025. After that, we switch to a standard 2% processing fee only on digital payments. Cash transactions remain free forever."
  },
  {
    question: "Can I migrate my existing customer data?",
    answer: "Absolutely. Our 'White Glove' onboarding team handles the entire migration from Excel, paper books, or other software (Zenoti, Fresha) for free. We ensure zero downtime for your salon."
  },
  {
    question: "Is the hardware included?",
    answer: "ClassicCut works on any iPad, Android Tablet, or Desktop you already own. If you need hardware, we offer a 'Smart Salon Kit' (Tablet + Stand + Printer) at cost price for our partners."
  },
  {
    question: "What happens if my internet goes down?",
    answer: "The ClassicCut Owner App has an 'Offline Mode'. You can continue checking in guests and managing queues. Data syncs automatically once you're back online."
  }
];

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative w-full py-24 bg-[#191D2B] text-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* LEFT COLUMN: Support Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-4xl font-bold mb-4 metallic-text">Support & Care</h2>
            <p className="text-slate-400">Our engineering team is based in Pune and available 6 days a week to help you scale.</p>
          </div>

          <div className="space-y-6">
            <ContactCard 
              icon={<Mail className="text-[#D4AF37]" />}
              title="Email Us"
              lines={["support@smartbiz.ltd", "support@thynktech.ltd"]}
            />
            <ContactCard 
              icon={<Phone className="text-[#D4AF37]" />}
              title="Call Line"
              lines={["+91 80696 40559", "Mon–Sat: 9 AM – 6 PM IST"]}
            />
            <ContactCard 
              icon={<MapPin className="text-[#D4AF37]" />}
              title="HQ Visit"
              lines={[
                "Office No. 1041, 10th Floor",
                "Gera's Imperium Rise, Hinjawadi Phase 2",
                "Pune – 411057, Maharashtra, India"
              ]}
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Accordion */}
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div 
              key={i} 
              className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                <span className="text-[#D4AF37]">
                  {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <div className="p-6 pt-0 text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

// FIX: Added explicit interface to remove 'any'
interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  lines: string[];
}

const ContactCard = ({ icon, title, lines }: ContactCardProps) => (
  <div className="flex items-start gap-4 p-4 rounded-xl border border-white/5 hover:border-[#D4AF37]/30 transition-colors bg-[#0f111a]">
    <div className="mt-1">{icon}</div>
    <div>
      <h4 className="font-bold text-white mb-1">{title}</h4>
      {lines.map((line, i) => (
        <p key={i} className="text-sm text-slate-400">{line}</p>
      ))}
    </div>
  </div>
);