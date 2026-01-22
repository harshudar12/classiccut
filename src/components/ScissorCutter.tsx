'use client';
import React, { forwardRef } from 'react';

type ScissorProps = { bladeAngle: number };

export const ScissorCutter = forwardRef<SVGSVGElement, ScissorProps>(({ bladeAngle }, ref) => {
  return (
    <svg 
      ref={ref} 
      viewBox="0 0 100 200" 
      className="w-full h-full overflow-visible"
      // Changed shadow to a cool blue-black to match the theme
      style={{ filter: 'drop-shadow(0px 20px 40px rgba(0,0,0,0.6))' }}
    >
      <defs>
        {/* NEW: Silver Gradient for Handles */}
        <linearGradient id="silverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>

      <g transform="translate(50, 40)"> 
        
        {/* Left Blade (Steel) */}
        <g style={{ transform: `rotate(-${bladeAngle}deg)`, transition: 'transform 0.1s linear' }}>
          {/* Blade */}
          <path d="M -8 10 L -4 140 L 0 10 Z" fill="#f1f5f9" /> 
          {/* Handle (Now Silver) */}
          <path d="M -12 10 C -30 0, -45 -40, -15 -50 C -5 -55, -2 -25, -8 0" 
                fill="none" stroke="url(#silverGradient)" strokeWidth="6" /> 
        </g>

        {/* Right Blade (Steel) */}
        <g style={{ transform: `rotate(${bladeAngle}deg)`, transition: 'transform 0.1s linear' }}>
          <path d="M 8 10 L 4 140 L 0 10 Z" fill="#cbd5e1" />
          <path d="M 12 10 C 30 0, 45 -40, 15 -50 C 5 -55, 2 -25, 8 0" 
                fill="none" stroke="url(#silverGradient)" strokeWidth="6" />
        </g>

        {/* Pivot Screw (THE ONLY GOLD ACCENT) */}
        <circle cx="0" cy="10" r="5" fill="#191D2B" stroke="#D4AF37" strokeWidth="2" />
        <circle cx="0" cy="10" r="2" fill="#D4AF37" />
      </g>
    </svg>
  );
});
ScissorCutter.displayName = 'ScissorCutter';