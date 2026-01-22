'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { useModal } from '@/context/ModalContext';
import { useState } from 'react';

export const BookingModal = () => {
  const { isOpen, closeModal } = useModal();
  const [step, setStep] = useState(1);

  // Close on Escape key
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 1. Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60]"
          />

          {/* 2. The Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-[#191D2B] border border-white/10 rounded-3xl p-8 z-[70] shadow-2xl"
          >
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            {step === 1 ? (
              <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-2">Join the Elite</h2>
                    <p className="text-slate-400 text-sm">Get early access to the Salon Owner Operating System.</p>
                </div>

                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Brand Name</label>
                    <input type="text" placeholder="e.g. The Royal Barber" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors" required />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">Phone Number</label>
                    <input type="tel" placeholder="+91 98765 43210" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors" required />
                  </div>

                  <button type="submit" className="w-full bg-[#D4AF37] text-black font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg shadow-[#D4AF37]/20">
                    Get Access Code
                  </button>
                </form>

                <p className="text-xs text-center text-slate-500">
                    No credit card required. Invite only.
                </p>
              </div>
            ) : (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check size={32} />
                </div>
                <h3 className="text-xl font-bold text-white">You're on the list.</h3>
                <p className="text-slate-400 text-sm">
                    Our concierge team will WhatsApp you your personal access code within 2 hours.
                </p>
                <button onClick={closeModal} className="text-sm text-[#D4AF37] hover:underline">
                    Close Window
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};