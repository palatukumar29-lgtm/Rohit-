import React from 'react';

interface GyanLogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

export const GyanLogo: React.FC<GyanLogoProps> = ({ 
  className = '', 
  size = 120, 
  glow = true 
}) => {
  return (
    <div 
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        className={`w-full h-full select-none transition-all duration-500 ${
          glow ? 'drop-shadow-[0_0_15px_rgba(34,197,94,0.45)]' : ''
        }`}
      >
        <defs>
          {/* Radial glow for logo background */}
          <radialGradient id="logoBg" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="100%" stopColor="#030712" />
          </radialGradient>

          {/* Glowing Green gradient for the leaf and text */}
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>

          {/* Circular paths for text mapping */}
          {/* Top arc (clockwise) */}
          <path
            id="textArcTop"
            d="M 25 100 A 75 75 0 0 1 175 100"
            fill="none"
          />
          {/* Bottom arc (clockwise but text will start from left to right) */}
          <path
            id="textArcBottom"
            d="M 175 100 A 75 75 0 0 1 25 100"
            fill="none"
          />
        </defs>

        {/* Outer Circular Badge Background */}
        <circle cx="100" cy="100" r="94" fill="url(#logoBg)" stroke="#22c55e" strokeWidth="2.5" />
        
        {/* Double Inner Thin Border Ring */}
        <circle cx="100" cy="100" r="90" fill="none" stroke="#4ade80" strokeWidth="0.75" strokeDasharray="3,3" />
        <circle cx="100" cy="100" r="68" fill="none" stroke="#22c55e" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="65" fill="none" stroke="#22c55e" strokeWidth="0.5" />

        {/* Circular text using svg textPath */}
        <text className="font-sans font-bold uppercase tracking-[0.24em] fill-emerald-400 text-[13.5px]">
          <textPath href="#textArcTop" startOffset="50%" textAnchor="middle">
            Gyan Vistar
          </textPath>
        </text>

        <text className="font-sans font-bold uppercase tracking-[0.24em] fill-emerald-400 text-[13.5px]">
          <textPath href="#textArcBottom" startOffset="50%" textAnchor="middle">
            Gyan Vistar
          </textPath>
        </text>

        {/* Center Leaf Symbol */}
        <g transform="translate(68, 62)">
          {/* Left / Outer large leaf petal */}
          <path
            d="M 32,5 C 32,5 5,28 5,50 C 5,68 18,76 32,76 C 46,76 59,68 59,50 C 59,28 32,5 32,5 Z"
            fill="none"
            stroke="#4ade80"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Dynamic filled leaf body inside */}
          <path
            d="M 32,12 C 32,12 11,32 11,48 C 11,62 20,68 32,68 C 44,68 53,62 53,48 C 53,32 32,12 32,12 Z
               M 32,24 C 32,24 43,38 43,48 C 43,54 38,58 32,58 C 26,58 21,54 21,48 C 21,38 32,24 32,24 Z"
            fill="url(#leafGrad)"
          />
          {/* Subtle curved leaf center spine */}
          <path
            d="M 32,12 C 32,32 32,58 32,68"
            stroke="#86efac"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
};
export default GyanLogo;
