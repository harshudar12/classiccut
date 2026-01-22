'use client';

import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-50 bg-[#0b0d14] text-slate-400 pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-2xl font-bold text-white mb-4 metallic-text">ClassicCut</h2>
          <p className="text-sm leading-relaxed mb-6">
            The operating system for the next generation of barbers and salon owners.
          </p>
          <div className="flex gap-4">
            <SocialIcon icon={<Instagram size={20} />} />
            <SocialIcon icon={<Twitter size={20} />} />
            <SocialIcon icon={<Linkedin size={20} />} />
            <SocialIcon icon={<Facebook size={20} />} />
          </div>
        </div>

        {/* Links Column 1 */}
        <div>
          <h3 className="text-white font-bold mb-6">Product</h3>
          <ul className="space-y-4 text-sm">
            <FooterLink>Salon Software</FooterLink>
            <FooterLink>Customer App</FooterLink>
            <FooterLink>Hardware Kit</FooterLink>
            <FooterLink>Pricing</FooterLink>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div>
          <h3 className="text-white font-bold mb-6">Company</h3>
          <ul className="space-y-4 text-sm">
            <FooterLink>About Us</FooterLink>
            <FooterLink>Careers</FooterLink>
            <FooterLink>Blog</FooterLink>
            <FooterLink>Contact</FooterLink>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h3 className="text-white font-bold mb-6">Contact</h3>
          <ul className="space-y-4 text-sm">
            <li>+91 80696 40559</li>
            <li>support@smartbiz.ltd</li>
            <li className="leading-relaxed">
              Office 1041, Gera's Imperium Rise,<br />Hinjawadi, Pune, India
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs">
        <p>© 2026 ClassicCut. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="cursor-pointer hover:text-white">Privacy Policy</span>
          <span className="cursor-pointer hover:text-white">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}

const SocialIcon = ({ icon }: any) => (
  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all cursor-pointer">
    {icon}
  </div>
);

const FooterLink = ({ children }: { children: React.ReactNode }) => (
  <li className="hover:text-[#D4AF37] cursor-pointer transition-colors">{children}</li>
);