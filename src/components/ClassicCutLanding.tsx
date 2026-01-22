'use client';

import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useModal } from '@/context/ModalContext';
import { PhoneMockup } from './ui/PhoneMockup';
import { DashboardWidget } from './ui/DashboardWidget';
import { ArrowRight, Scissors, Calendar, TrendingUp, Users } from 'lucide-react';

export default function ClassicCutLanding() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { openModal } = useModal();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-char", 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: "power2.out" }
      );
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=500%",
          pin: true,
          scrub: 1,
        }
      });
      tl.to(".hero-group", { opacity: 0, x: -50, filter: "blur(5px)", duration: 2 }, 0);
      tl.fromTo(".section-customer", { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 2 }, 0.5);
      tl.to(".section-customer", { x: -50, opacity: 0, duration: 2 }, 2);
      tl.fromTo(".section-owner", { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 2 }, 2.5);
      tl.to(".section-owner", { y: -50, opacity: 0, duration: 1.5 }, 4);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} id="landing-container" className="relative w-full h-screen overflow-hidden bg-[#191D2B]">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-20 grayscale mix-blend-overlay">
          <source src="https://cdn.coverr.co/videos/coverr-barber-spraying-water-on-hair-5517/1080p.mp4" type="video/mp4" />
        </video>
        {/* PURE DARK GRADIENT - No tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#191D2B] via-[#191D2B]/95 to-[#191D2B]/80" />
      </div>

      {/* HERO */}
      <section className="hero-group absolute inset-0 z-20 pointer-events-none container mx-auto px-6 h-full flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full h-full items-center">
            
            {/* LEFT: Text */}
            <div className="flex flex-col justify-center items-start text-left pointer-events-auto pt-20 md:pt-0">
                {/* Badge: Slate/White instead of Gold */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-bold uppercase tracking-widest mb-8">
                     The New Standard
                </div>
                
                {/* PURE WHITE TYPOGRAPHY */}
                <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.9] text-white">
                {"CLASSIC".split('').map((char, i) => (
                    <span key={i} className="hero-char inline-block">{char}</span>
                ))}
                <br />
                {/* No Gold Text - All White for minimal look */}
                {"CUT".split('').map((char, i) => (
                    <span key={'cut'+i} className="hero-char inline-block">{char}</span>
                ))}
                </h1>

                <p className="text-lg md:text-2xl text-slate-400 font-light mt-8 max-w-lg leading-relaxed">
                    The operating system for <span className="text-white font-medium">elite</span> salons.
                </p>
                <div className="mt-12">
                    {/* BUTTON: White with Black text */}
                    <button onClick={openModal} className="px-8 py-4 bg-white hover:bg-slate-200 text-[#191D2B] font-bold rounded-full transition-all flex items-center gap-2 group shadow-xl shadow-white/5">
                        Get Started <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>

            <div className="hidden md:block h-full"></div>
        </div>
      </section>

      {/* CUSTOMER */}
      <section className="section-customer absolute inset-0 flex items-center justify-between px-6 md:px-20 opacity-0 pointer-events-none z-20">
        <div className="hidden md:flex flex-1 justify-center pointer-events-auto scale-90 origin-left">
             <PhoneMockup />
        </div>
        <div className="w-full md:w-1/2 text-right p-8 pointer-events-auto">
          <div className="inline-block px-4 py-1 rounded-full border border-slate-500 text-slate-300 text-xs font-bold uppercase mb-4 tracking-widest">
            For Guests
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">Precision<br/>Booking</h2>
          <div className="space-y-4 flex flex-col items-end">
            <FeatureRow icon={<Calendar />} text="No-Gap Scheduling" align="right" />
            <FeatureRow icon={<Scissors />} text="Style Profiles" align="right" />
          </div>
        </div>
      </section>

      {/* OWNER */}
      <section className="section-owner absolute inset-0 flex items-center justify-between px-6 md:px-20 opacity-0 pointer-events-none z-20">
        <div className="w-full md:w-1/2 text-left p-8 pointer-events-auto">
           <div className="inline-block px-4 py-1 rounded-full border border-slate-500 text-slate-300 text-xs font-bold uppercase mb-4 tracking-widest">
            For Owners
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">Sharper<br/>Insights</h2>
          <div className="space-y-4 flex flex-col items-start">
            <FeatureRow icon={<TrendingUp />} text="Real-time Analytics" align="left" />
            <FeatureRow icon={<Users />} text="Staff Commissioning" align="left" />
          </div>
        </div>
        <div className="hidden md:flex flex-1 justify-center pointer-events-auto scale-90 origin-right">
            <DashboardWidget />
        </div>
      </section>

    </div>
  );
}

// Icons are now pure white, no gold
const FeatureRow = ({ icon, text, align }: { icon: React.ReactNode, text: string, align: 'left' | 'right' }) => (
  <div className={`flex items-center gap-4 text-xl md:text-2xl font-light text-slate-200 ${align === 'right' ? 'flex-row-reverse md:flex-row md:justify-end' : 'justify-start'}`}>
    {align === 'left' && <span className="text-white">{icon}</span>}
    <span>{text}</span>
    {align === 'right' && <span className="text-white">{icon}</span>}
  </div>
);