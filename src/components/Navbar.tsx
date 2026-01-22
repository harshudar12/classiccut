'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useModal } from '@/context/ModalContext';
import { Menu, X, ArrowRight } from 'lucide-react';

export const Navbar = () => {
  const { openModal } = useModal();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 md:px-12 backdrop-blur-md bg-[#191D2B]/70 border-b border-white/5"
      >
        <div className="text-xl font-bold metallic-text tracking-tight cursor-pointer z-50 relative">
          ClassicCut
        </div>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <NavLink href="#">Features</NavLink>
          <NavLink href="#">Testimonials</NavLink>
          <NavLink href="#">Pricing</NavLink>
        </div>

        {/* DESKTOP CTA */}
        <div className="hidden md:block">
          <button 
            onClick={openModal}
            className="px-5 py-2 bg-white/10 border border-white/10 rounded-full text-sm font-bold text-white hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] transition-all"
          >
            Get App
          </button>
        </div>

        {/* MOBILE HAMBURGER */}
        <button 
          onClick={toggleMenu}
          className="md:hidden z-50 p-2 text-white hover:text-[#D4AF37] transition-colors relative"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      {/* MOBILE FULLSCREEN MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#191D2B] flex flex-col justify-center px-6"
          >
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="space-y-6">
              <MobileNavLink onClick={toggleMenu} index={0}>Features</MobileNavLink>
              <MobileNavLink onClick={toggleMenu} index={1}>Testimonials</MobileNavLink>
              <MobileNavLink onClick={toggleMenu} index={2}>Pricing</MobileNavLink>
              <MobileNavLink onClick={toggleMenu} index={3}>Support</MobileNavLink>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-12 pt-12 border-t border-white/10"
            >
              <button 
                onClick={() => { toggleMenu(); openModal(); }}
                className="w-full py-4 bg-[#D4AF37] text-black font-bold rounded-xl text-lg flex items-center justify-center gap-2"
              >
                Get Access Code <ArrowRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Sub-components for cleaner code
const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <a href={href} className="hover:text-[#D4AF37] transition-colors relative group">
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4AF37] transition-all group-hover:w-full" />
  </a>
);

const MobileNavLink = ({ children, onClick, index }: any) => (
  <motion.div
    initial={{ x: -50, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ delay: 0.1 * index }}
  >
    <button onClick={onClick} className="text-4xl font-bold text-slate-300 hover:text-white hover:pl-4 transition-all text-left w-full">
      {children}
    </button>
  </motion.div>
);