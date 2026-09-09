// src/components/cinematic/SystemSignalCore.jsx
// Interactive Engineering Signal Core
// Responsive vector geometry reacting to pointer coordinates, velocity, click shockwaves, and system states.

import React, { useEffect, useRef, useState } from 'react';

export default function SystemSignalCore({ 
  stage, 
  onSignalTrigger, 
  isEasterEgg = false,
  pointerOffset = { x: 0, y: 0 },
  pointerVelocity = 0,
}) {
  const containerRef = useRef(null);
  const [pulseKey, setPulseKey] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Click shockwave trigger
  const handleClick = (e) => {
    e.stopPropagation();
    setPulseKey(prev => prev + 1);
    onSignalTrigger?.('SIGNAL_PULSE');
  };

  // Subtle angle calculation from mouse offset
  const angle = Math.atan2(pointerOffset.y, pointerOffset.x) * (180 / Math.PI);
  const distance = Math.min(Math.hypot(pointerOffset.x, pointerOffset.y), 120);
  const normalizedDistance = distance / 120;

  return (
    <div 
      ref={containerRef}
      onClick={handleClick}
      onMouseEnter={() => {
        setIsHovered(true);
        onSignalTrigger?.('SIGNAL_HOVER');
      }}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center cursor-pointer select-none group"
      title="SYSTEM SIGNAL CORE // CLICK TO PULSE"
    >
      {/* 01: Ambient Resonance Glow */}
      <div 
        className={`absolute inset-0 rounded-full transition-all duration-700 pointer-events-none ${
          isEasterEgg 
            ? 'bg-[#FF5A1F]/30 blur-2xl scale-125' 
            : isHovered 
            ? 'bg-[#FF5A1F]/20 blur-xl scale-110' 
            : 'bg-[#FF5A1F]/8 blur-lg scale-95'
        }`}
      />

      {/* 02: SVG Technical Geometry Engine */}
      <svg 
        viewBox="0 0 200 200" 
        className="w-full h-full transform transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${pointerOffset.x * 0.12}px, ${pointerOffset.y * 0.12}px, 0) scale(${isHovered ? 1.04 : 1})`,
        }}
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#FF5A1F" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FF5A1F" stopOpacity="0" />
          </radialGradient>
          
          <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#85827A" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Outer Stator Calibration Ring */}
        <circle 
          cx="100" 
          cy="100" 
          r="86" 
          fill="none" 
          stroke={isEasterEgg ? '#FF5A1F' : '#292824'} 
          strokeWidth="1" 
          strokeDasharray="2 6"
          className="transition-all duration-500"
        />

        {/* 4 Precision Axis Tick Marks */}
        <line x1="100" y1="6" x2="100" y2="16" stroke={isEasterEgg ? '#FF5A1F' : '#85827A'} strokeWidth="1.5" />
        <line x1="100" y1="184" x2="100" y2="194" stroke={isEasterEgg ? '#FF5A1F' : '#85827A'} strokeWidth="1.5" />
        <line x1="6" y1="100" x2="16" y2="100" stroke={isEasterEgg ? '#FF5A1F' : '#85827A'} strokeWidth="1.5" />
        <line x1="184" y1="100" x2="194" y2="100" stroke={isEasterEgg ? '#FF5A1F' : '#85827A'} strokeWidth="1.5" />

        {/* Mid Rotor Ring — Rotates slowly + reacts to pointer */}
        <g 
          style={{ 
            transformOrigin: '100px 100px',
            transform: `rotate(${angle + (pointerVelocity * 15)}deg)`,
            transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          <circle 
            cx="100" 
            cy="100" 
            r="64" 
            fill="none" 
            stroke={isHovered ? '#FF5A1F' : '#292824'} 
            strokeWidth={isHovered ? '1.5' : '1'} 
            strokeDasharray="30 18 8 18"
            className="transition-colors duration-300"
          />
          {/* Active Sector Filament */}
          <path 
            d="M 100 36 A 64 64 0 0 1 145 55" 
            fill="none" 
            stroke="#FF5A1F" 
            strokeWidth="2.5" 
            strokeLinecap="round"
          />
          {/* Tracking Satellite Node */}
          <circle cx="145" cy="55" r="2.5" fill="#FF5A1F" />
        </g>

        {/* Dynamic Pointer Vector Ray (Bends toward pointer) */}
        <line 
          x1="100" 
          y1="100" 
          x2={100 + (pointerOffset.x * 0.45)} 
          y2={100 + (pointerOffset.y * 0.45)} 
          stroke="#FF5A1F" 
          strokeWidth={1 + (normalizedDistance * 1.5)} 
          strokeOpacity={0.35 + (normalizedDistance * 0.45)}
          strokeDasharray="3 3"
        />

        {/* Inner Frequency Orbit */}
        <circle 
          cx="100" 
          cy="100" 
          r={28 + (normalizedDistance * 8)} 
          fill="none" 
          stroke={isEasterEgg ? '#FF5A1F' : '#85827A'} 
          strokeWidth="1" 
          strokeDasharray="4 4"
          className="transition-all duration-300"
        />

        {/* Central Signal Core Node */}
        <circle 
          cx="100" 
          cy="100" 
          r={isEasterEgg ? 14 : isHovered ? 11 : 8} 
          fill="url(#coreGlow)" 
          className="transition-all duration-300"
        />
        <circle 
          cx="100" 
          cy="100" 
          r="4.5" 
          fill="#FF5A1F" 
          className="animate-pulse"
        />

        {/* Click Shockwave Expansion Keyframe */}
        {pulseKey > 0 && (
          <circle 
            key={pulseKey}
            cx="100" 
            cy="100" 
            r="8"
            fill="none"
            stroke="#FF5A1F"
            strokeWidth="2"
            className="animate-ping"
            style={{ transformOrigin: '100px 100px', animationDuration: '0.9s' }}
          />
        )}
      </svg>

      {/* 03: Precision Telemetry Labels */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 whitespace-nowrap text-[0.6rem] font-mono tracking-widest text-[#85827A] uppercase transition-colors group-hover:text-[#FF5A1F]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-ping" />
        <span>SYS_CORE // {isEasterEgg ? 'OVERDRIVE' : isHovered ? 'RESONATING' : 'ONLINE'}</span>
      </div>
    </div>
  );
}
