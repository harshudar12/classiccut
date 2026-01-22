'use client';

import { Instagram, Twitter, Linkedin } from 'lucide-react'; // Removed unused 'Facebook'

export default function Footer() {
  return (
    <footer className="relative z-50 bg-[#0b0d14] text-slate-400 pt-24 pb-12 border-t border-[#D4AF37]/10 overflow-hidden">
       {/* Background Glow */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 relative z-10">
        
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-1 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white metallic-text">ClassicCut</h2>
            <p className="text-sm mt-2">The OS for modern salons.</p>
          </div>
          <div className="flex gap-3">
            <SocialIcon icon={<Instagram size={18} />} />
            <SocialIcon icon={<Twitter size={18} />} />
            <SocialIcon icon={<Linkedin size={18} />} />
          </div>
        </div>

        {/* Links Column 1 */}
        <div>
          <h3 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Product</h3>
          <ul className="space-y-3 text-sm font-medium">
            <FooterLink>Features</FooterLink>
            <FooterLink>Salon App</FooterLink>
            <FooterLink>Customer App</FooterLink>
            <FooterLink>Pricing</FooterLink>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div>
          <h3 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Company</h3>
          <ul className="space-y-3 text-sm font-medium">
            <FooterLink>About</FooterLink>
            <FooterLink>Careers</FooterLink>
            <FooterLink>Contact</FooterLink>
            <FooterLink>Legal</FooterLink>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h3 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Contact</h3>
          <ul className="space-y-4 text-sm font-medium leading-relaxed">
            <li><a href="tel:+918069640559" className="hover:text-[#D4AF37] transition-colors">+91 80696 40559</a></li>
            <li><a href="mailto:support@classiccut.com" className="hover:text-[#D4AF37] transition-colors">support@classiccut.com</a></li>
            <li className="text-slate-500">
              Pune, India
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 relative z-10">
        <p>© 2026 ClassicCut. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0 font-medium">
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy</a>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}

// FIX: Added interface to remove 'any'
interface SocialIconProps {
  icon: React.ReactNode;
}

const SocialIcon = ({ icon }: SocialIconProps) => (
  <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all group">
    <span className="group-hover:scale-110 transition-transform">{icon}</span>
  </a>
);

const FooterLink = ({ children }: { children: React.ReactNode }) => (
  <li>
    <a href="#" className="hover:text-[#D4AF37] transition-colors block py-1">
      {children}
    </a>
  </li>
);