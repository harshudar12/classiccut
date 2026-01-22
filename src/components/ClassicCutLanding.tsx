'use client';

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useModal } from '@/context/ModalContext'; 
import { ChakraWheel } from './ChakraWheel';
import { PhoneMockup } from './ui/PhoneMockup';
import { DashboardWidget } from './ui/DashboardWidget';
import { 
  Scissors, 
  Calendar, 
  Smartphone, 
  TrendingUp, 
  Users 
} from 'lucide-react';

export default function ClassicCutLanding() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<SVGSVGElement>(null);
  const heroTextRef = useRef<HTMLHeadingElement>(null); 
  
  const { openModal } = useModal(); 

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      
      // --- A. TEXT REVEAL ANIMATION (On Load) ---
      gsap.fromTo(".hero-word", 
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1, 
          stagger: 0.1, 
          ease: "power4.out", 
          delay: 0.2 
        }
      );

      // --- B. SCROLL ANIMATION LOGIC ---
      const mm = gsap.matchMedia();

      // 🖥️ DESKTOP (Min Width: 800px)
      mm.add("(min-width: 800px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=400%",
            pin: true,
            scrub: 1, 
          }
        });

        // 1. Wheel Constant Rotation
        tl.to(wheelRef.current, { rotate: 360, ease: "none", duration: 4 }, 0);

        // 2. Scene Transitions
        // -> To Customer App
        tl.to(wheelRef.current, { scale: 0.65, xPercent: -35, opacity: 0.8 }, 0.5);
        tl.to(".section-hero", { yPercent: -100, opacity: 0 }, 0.5);
        tl.fromTo(".section-customer", { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1 }, 0.5);

        // -> To Owner Dashboard
        tl.to(wheelRef.current, { xPercent: 35 }, 1.5);
        tl.to(".section-customer", { yPercent: -100, opacity: 0 }, 1.5);
        tl.fromTo(".section-owner", { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1 }, 1.5);

        // -> To CTA
        tl.to(wheelRef.current, { xPercent: 0, scale: 1.5, opacity: 0 }, 2.5);
        tl.to(".section-owner", { yPercent: -100, opacity: 0 }, 2.5);
        tl.fromTo(".section-cta", { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1 }, 2.5);
      });

      // 📱 MOBILE (Max Width: 799px)
      mm.add("(max-width: 799px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=400%",
            pin: true,
            scrub: 0.5,
          }
        });

        tl.to(wheelRef.current, { rotate: 360, ease: "none", duration: 4 }, 0);
        tl.to(wheelRef.current, { opacity: 0.15, scale: 0.8 }, 0.2);

        tl.to(".section-hero", { yPercent: -50, opacity: 0 }, 0.5);
        tl.fromTo(".section-customer", { yPercent: 50, opacity: 0 }, { yPercent: 0, opacity: 1 }, 0.5);

        tl.to(".section-customer", { yPercent: -50, opacity: 0 }, 1.5);
        tl.fromTo(".section-owner", { yPercent: 50, opacity: 0 }, { yPercent: 0, opacity: 1 }, 1.5);

        tl.to(".section-owner", { yPercent: -50, opacity: 0 }, 2.5);
        tl.fromTo(".section-cta", { yPercent: 50, opacity: 0 }, { yPercent: 0, opacity: 1 }, 2.5);
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#191D2B] text-[#F8FAFC]">
      
      {/* --- FIXED BACKGROUND LAYER: THE WHEEL --- */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
        <div className="w-[90vw] h-[90vw] md:w-[45vw] md:h-[45vw]">
          <ChakraWheel ref={wheelRef} />
        </div>
      </div>

      {/* --- SCROLLABLE CONTENT LAYERS --- */}
      
      {/* 1. HERO SECTION */}
      <section className="section-hero absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-4 pointer-events-none">
        
        {/* BACKGROUND VIDEO LAYER */}
        <div className="absolute inset-0 z-[-1] overflow-hidden">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover opacity-20 grayscale"
            >
              <source src="https://cdn.coverr.co/videos/coverr-barber-spraying-water-on-hair-5517/1080p.mp4" type="video/mp4" />
            </video>
            {/* Gradient Overlay to fade video into dark background */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#191D2B] via-[#191D2B]/90 to-[#191D2B]" />
        </div>

        <div className="pointer-events-auto flex flex-col items-center relative z-10">
            <h1 ref={heroTextRef} className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 metallic-text overflow-hidden">
                <span className="hero-word inline-block mr-2">Classic</span>
                <span className="hero-word inline-block">Cut</span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-400 max-w-xl font-light">
                Powering the Next Generation of Smart Salons
            </p>
            <div className="mt-8 flex items-center gap-2 text-[#D4AF37] border border-[#D4AF37]/30 px-4 py-2 rounded-full text-sm bg-[#D4AF37]/5 backdrop-blur-md hover:bg-[#D4AF37]/10 transition-colors cursor-default">
                <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"/>
                0% Fees until December 2025
            </div>
        </div>
      </section>

      {/* 2. CUSTOMER EXPERIENCE */}
      <section className="section-customer absolute inset-0 flex items-center justify-center md:justify-between z-10 px-6 md:px-20 opacity-0 pointer-events-none">
        <div className="hidden md:flex flex-1 justify-center pointer-events-auto transform scale-90 lg:scale-100">
             <PhoneMockup />
        </div>
        <div className="md:w-1/2 text-center md:text-right space-y-8 pointer-events-auto">
          <h2 className="text-4xl md:text-6xl font-bold">Effortless<br/>Bookings</h2>
          <div className="space-y-6 flex flex-col items-center md:items-end">
            <FeatureRow icon={<Calendar />} text="Smart Scheduling" align="right" />
            <FeatureRow icon={<Scissors />} text="Instant Reschedule" align="right" />
            <FeatureRow icon={<Smartphone />} text="Cashless Payments" align="right" />
          </div>
          <div className="md:hidden mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
            <p className="text-xs text-slate-400">Experience the App</p>
          </div>
        </div>
      </section>

      {/* 3. OWNER DASHBOARD */}
      <section className="section-owner absolute inset-0 flex items-center justify-center md:justify-between z-10 px-6 md:px-20 opacity-0 pointer-events-none">
        <div className="md:w-1/2 text-center md:text-left space-y-8 pointer-events-auto">
          <h2 className="text-4xl md:text-6xl font-bold">Total<br/>Control</h2>
          <div className="space-y-6 flex flex-col items-center md:items-start">
            <FeatureRow icon={<TrendingUp />} text="+140% Revenue Growth" align="left" />
            <FeatureRow icon={<Users />} text="Staff Performance Tracking" align="left" />
          </div>
        </div>
        <div className="hidden md:flex flex-1 justify-center pointer-events-auto transform scale-90 lg:scale-100">
            <DashboardWidget />
        </div>
      </section>

      {/* 4. FINAL CTA */}
      <section className="section-cta absolute inset-0 flex flex-col items-center justify-center z-10 px-4 opacity-0 pointer-events-none">
        <div className="pointer-events-auto flex flex-col items-center w-full">
            <h2 className="text-5xl md:text-7xl font-bold mb-8 text-center">Ready to Scale?</h2>
            <div className="flex flex-col md:flex-row gap-4 w-full max-w-lg">
            <button 
                onClick={openModal} 
                className="flex-1 h-14 bg-[#D4AF37] text-black font-bold rounded-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            >
                Download Salon App
            </button>
            <button className="flex-1 h-14 border border-slate-600 text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                Download Customer App
            </button>
            </div>
            <p className="mt-8 text-sm text-slate-500">Trusted by 5,000+ brands in India</p>
        </div>
      </section>

    </div>
  );
}

// Helper UI Component for features
const FeatureRow = ({ icon, text, align }: { icon: React.ReactNode, text: string, align: 'left' | 'right' }) => (
  <div className={`flex items-center gap-4 text-xl text-slate-300 ${align === 'right' ? 'flex-row-reverse md:flex-row md:justify-end' : 'justify-start'}`}>
    {align === 'left' && <span className="text-[#D4AF37]">{icon}</span>}
    {text}
    {align === 'right' && <span className="text-[#D4AF37]">{icon}</span>}
  </div>
);