'use client';

import React, { useMemo } from 'react';

// Single Scissor Blade Component
const ScissorBlade = ({ angle }: { angle: number }) => {
  return (
    <g transform={`rotate(${angle} 50 50)`} className="origin-center">
      <circle cx="50" cy="82" r="3.5" stroke="#D4AF37" strokeWidth="1.5" fill="none" />
      <circle cx="50" cy="82" r="2.5" fill="#1a1a1a" />
      <path
        d="M 48.5 78 L 48 20 C 48 15, 52 15, 52 20 L 51.5 78 Z"
        fill="url(#bladeGradient)"
        filter="drop-shadow(0px 2px 3px rgba(0,0,0,0.5))"
      />
      <circle cx="50" cy="45" r="1.5" fill="#D4AF37" />
    </g>
  );
};

// FIX: Changed {} to React.SVGProps<SVGSVGElement>
export const ChakraWheel = React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>((props, ref) => {
  const bladeCount = 12; 
  
  const blades = useMemo(() => {
    return Array.from({ length: bladeCount }).map((_, i) => (
      <ScissorBlade key={i} angle={(360 / bladeCount) * i} />
    ));
  }, []);

  return (
    <svg 
      ref={ref}
      viewBox="0 0 100 100" 
      className="w-full h-full overflow-visible"
      {...props} // Pass standard props through
    >
      <defs>
        <linearGradient id="bladeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8e8e8e" />
          <stop offset="40%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#d6d6d6" />
          <stop offset="100%" stopColor="#555555" />
        </linearGradient>
      </defs>
      
      <g className="origin-center">
        {blades}
        <circle cx="50" cy="50" r="8" fill="#191D2B" stroke="#D4AF37" strokeWidth="1" />
        <circle cx="50" cy="50" r="3" fill="#D4AF37" />
      </g>
    </svg>
  );
});

ChakraWheel.displayName = 'ChakraWheel';