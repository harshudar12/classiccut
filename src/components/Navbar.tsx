'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useModal } from '@/context/ModalContext';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const { openModal } = useModal();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navLinks = ['Features', 'Testimonials', 'FAQ'];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-[50] flex justify-between items-center px-6 py-6 md:px-12 transition-all duration-300"
      >
        <div className="absolute inset-0 pointer-events-none" />
        
        {/* LOGO: White Square, Black Text */}
        <div className="z-50 flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#191D2B] font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
            C
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            ClassicCut
          </span>
        </div>

        {/* DESKTOP LINKS: Clean White Glass */}
        <div className="hidden md:flex items-center gap-1 bg-white/5 backdrop-blur-md px-2 py-2 rounded-full border border-white/10 shadow-2xl">
          {navLinks.map((link) => (
            <NavLink key={link} href={`#${link.toLowerCase()}`}>{link}</NavLink>
          ))}
          <div className="w-[1px] h-4 bg-white/20 mx-2" />
          {/* BUTTON: White, High Contrast */}
          <button 
            onClick={openModal}
            className="px-6 py-2 bg-white text-[#191D2B] text-sm font-bold rounded-full hover:bg-slate-200 transition-colors"
          >
            Get App
          </button>
        </div>

        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden z-50 w-10 h-10 flex items-center justify-center bg-white/10 rounded-full text-white backdrop-blur-sm border border-white/5"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-2 z-[60] bg-[#191D2B]/95 backdrop-blur-xl rounded-3xl border border-white/10 flex flex-col justify-center px-8 shadow-2xl overflow-hidden"
          >
             <div className="space-y-6">
              {navLinks.map((item) => (
                 <div 
                    key={item} 
                    className="text-4xl font-bold text-white hover:text-slate-300 transition-colors cursor-pointer" 
                    onClick={() => setIsMobileMenuOpen(false)}
                 >
                    {item}
                 </div>
              ))}
              <hr className="border-white/10 my-8"/>
              <button 
                onClick={() => { setIsMobileMenuOpen(false); openModal(); }} 
                className="w-full py-5 bg-white text-[#191D2B] text-lg font-bold rounded-xl shadow-lg"
              >
                Get App Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <a href={href} className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-all">
    {children}
  </a>
);