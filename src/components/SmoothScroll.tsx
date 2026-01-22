'use client';

// FIX: Import from the package we actually installed
import { ReactLenis } from '@studio-freight/react-lenis'; 
import { gsap } from 'gsap';
import { useEffect, useRef } from 'react';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    // 1. Update ScrollTrigger on Lenis scroll
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    // 2. Bind GSAP's tick to Lenis
    gsap.ticker.add(update);

    // 3. Clean up
    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis 
      ref={lenisRef} 
      root 
      options={{
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      }}
    >
      {children}
    </ReactLenis>
  );
}