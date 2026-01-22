'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScissorCutter } from './ScissorCutter';

export const GlobalScissor = () => {
  const scissorRef = useRef<HTMLDivElement>(null);
  const [bladeAngle, setBladeAngle] = useState(0);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Safety: Kill old animations
    if (scissorRef.current) gsap.killTweensOf(scissorRef.current);

    const ctx = gsap.context(() => {
      
      // 1. INITIAL POSITION: Force Right Side (75%)
      gsap.set(scissorRef.current, { 
        top: "35%", 
        left: "75%", // <--- CRITICAL FIX: Starts on the right
        xPercent: -50, 
        yPercent: -50,
        scale: 1, 
        rotation: -10,
        opacity: 1,
        visibility: 'visible'
      });

      // 2. IDLE ANIMATION
      const idleTween = gsap.to(scissorRef.current, {
        y: "+=20",
        rotation: "-=5",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // 3. BLADE PHYSICS
      ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const snip = Math.min(velocity / 40, 35); 
          setBladeAngle(snip < 5 ? 0 : snip);
        }
      });

      // 4. MASTER MOVEMENT TIMELINE
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
          onUpdate: (self) => {
             if (self.getVelocity() > 10) idleTween.pause();
             else idleTween.play();
          }
        }
      });

      // --- MOVEMENT KEYFRAMES ---

      // 0% -> 15%: Stay Right (Hero Phase)
      tl.to(scissorRef.current, { top: "35%", left: "75%", rotation: -10, duration: 1 });

      // 15% -> 35%: Swing FAR LEFT (Customer Phase)
      tl.to(scissorRef.current, { 
        top: "50%", 
        left: "15%", // Move Left
        rotation: -35,
        scale: 0.85,
        duration: 2,
        ease: "power1.inOut"
      });

      // 35% -> 60%: Swing FAR RIGHT (Owner Phase)
      tl.to(scissorRef.current, { 
        top: "60%", 
        left: "85%", // Move Right
        rotation: 35,
        scale: 0.9,
        duration: 2,
        ease: "power1.inOut"
      });

      // 60% -> 80%: Center (Video Phase)
      tl.to(scissorRef.current, { 
        top: "50%", 
        left: "50%", 
        rotation: 0,
        scale: 1.4,
        duration: 2,
        ease: "elastic.out(1, 0.5)"
      });

      // 80% -> 100%: Exit
      tl.to(scissorRef.current, { scale: 0, opacity: 0, duration: 1 });

    });

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={scissorRef}
      className="fixed z-[9999] w-[180px] h-[360px] pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
      style={{ display: 'block', visibility: 'visible' }}
    >
      <ScissorCutter bladeAngle={bladeAngle} />
    </div>
  );
};