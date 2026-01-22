'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Smartphone } from 'lucide-react';
import { useModal } from '@/context/ModalContext';

export const BookingModal = () => {
  const { isOpen, closeModal } = useModal();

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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-[#191D2B]/80 backdrop-blur-md z-[60]"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-[#191D2B] border border-[#D4AF37]/30 rounded-[2rem] p-8 z-[70] shadow-[0_0_50px_rgba(212,175,55,0.2)]"
          >
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            <div className="text-center space-y-6 py-4">
                {/* Icon */}
                <div className="w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-[#aa771c] rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-[#D4AF37]/30 relative">
                    <Smartphone size={40} className="text-black" />
                    <Sparkles size={24} className="absolute -top-2 -right-2 text-white animate-pulse" />
                </div>
                
                {/* Text */}
                <div>
                    <h2 className="text-3xl font-black text-white mb-3 metallic-text">Coming Soon</h2>
                    <p className="text-slate-300 leading-relaxed">
                        We are putting the final polish on the ClassicCut experience. The app will be available on iOS & Android shortly.
                    </p>
                </div>

                {/* Notification Button */}
                <button 
                    onClick={closeModal}
                    className="w-full py-4 bg-[#D4AF37] text-black font-bold rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg"
                >
                    Notify Me When Live
                </button>
                
                <p className="text-xs text-slate-500">Join the waitlist of 5,000+ salons.</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};