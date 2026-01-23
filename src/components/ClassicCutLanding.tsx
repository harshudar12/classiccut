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
      
      // 1. Text Reveal
      gsap.fromTo(".hero-char", 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: "power2.out" }
      );

      // 2. Image Reveal (The Square Box on the Right)
      gsap.fromTo(".hero-image-box",
        { scale: 0.8, opacity: 0, rotation: 5 },
        { scale: 1, opacity: 1, rotation: 0, duration: 1.5, ease: "power3.out", delay: 0.2 }
      );

      // 3. Scroll Transitions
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
        {/* PURE DARK GRADIENT - Minimalist */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#191D2B] via-[#191D2B]/95 to-[#191D2B]/80" />
      </div>

      {/* HERO SECTION */}
      <section className="hero-group absolute inset-0 z-20 pointer-events-none container mx-auto px-6 h-full flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full h-full items-center">
            
            {/* LEFT: Text Content */}
            <div className="flex flex-col justify-center items-start text-left pointer-events-auto pt-20 md:pt-0">
                {/* Badge: Minimal Slate/White */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm font-bold uppercase tracking-widest mb-8">
                     The New Standard
                </div>
                
                {/* Typography: Pure White */}
                <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.9] text-white">
                {"CLASSIC".split('').map((char, i) => (
                    <span key={i} className="hero-char inline-block">{char}</span>
                ))}
                <br />
                {"CUT".split('').map((char, i) => (
                    <span key={'cut'+i} className="hero-char inline-block">{char}</span>
                ))}
                </h1>

                <p className="text-lg md:text-2xl text-slate-400 font-light mt-8 max-w-lg leading-relaxed">
                    The operating system for <span className="text-white font-medium">elite</span> salons.
                </p>
                <div className="mt-12">
                    {/* Button: White Pill */}
                    <button onClick={openModal} className="px-8 py-4 bg-white hover:bg-slate-200 text-[#191D2B] font-bold rounded-full transition-all flex items-center gap-2 group shadow-xl shadow-white/5">
                        Get Started <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>

            {/* RIGHT: Square Image (Anchor for Scissors) */}
            <div className="hidden md:flex h-full items-center justify-center relative">
                <div className="hero-image-box relative w-[500px] aspect-square rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/50 z-10 bg-[#0f111a]">
                    
                    {/* Minimalist Dark Image */}
                    <img 
                      src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=2070&auto=format&fit=crop" 
                      alt="Elite Salon Interior" 
                      className="w-full h-full object-cover opacity-60 hover:scale-105 transition-transform duration-700 grayscale-[30%]"
                    />
                    
                    {/* Glass Overlay Card */}
                    <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-slate-400 text-xs uppercase tracking-wider">Monthly Growth</span>
                            <span className="text-white text-xs font-bold">+24%</span>
                        </div>
                        <div className="text-3xl font-bold text-white">₹12.4L</div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* CUSTOMER SECTION */}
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

      {/* OWNER SECTION */}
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

// Minimalist Feature Row (White Icons)
const FeatureRow = ({ icon, text, align }: { icon: React.ReactNode, text: string, align: 'left' | 'right' }) => (
  <div className={`flex items-center gap-4 text-xl md:text-2xl font-light text-slate-200 ${align === 'right' ? 'flex-row-reverse md:flex-row md:justify-end' : 'justify-start'}`}>
    {align === 'left' && <span className="text-white">{icon}</span>}
    <span>{text}</span>
    {align === 'right' && <span className="text-white">{icon}</span>}
  </div>
);