// src/components/cinematic/SignatureProjectObject.jsx
// Signature Project Object: Interactive representation of Titanium Fest (13K+ users)
// Begins fragmented in 3 spatial layers, converges into a unified production interface via GSAP.

import React, { useRef, useState } from 'react';
import { ArrowUpRight, ShieldCheck, Activity, QrCode, Database } from 'lucide-react';

export default function SignatureProjectObject({ 
  isAssembled = false, 
  pointerOffset = { x: 0, y: 0 },
  onEnterProject,
}) {
  const [isHovered, setIsHovered] = useState(false);

  // Parallax 3D tilt calculation
  const tiltX = pointerOffset.y * -0.04;
  const tiltY = pointerOffset.x * 0.05;

  return (
    <div 
      onClick={onEnterProject}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full max-w-lg cursor-pointer select-none group perspective-1000"
      style={{ perspective: '1200px' }}
      data-cursor="active"
      data-cursor-text="ENTER PROJECT"
    >
      {/* Container with 3D Rotation */}
      <div 
        className="relative transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Subtle Ambient Back-Glow on Hover */}
        <div 
          className={`absolute -inset-2 rounded-xl transition-all duration-500 pointer-events-none ${
            isHovered 
              ? 'bg-[#FF5A1F]/15 blur-2xl opacity-100 scale-105' 
              : 'bg-transparent opacity-0'
          }`} 
        />

        {/* =========================================================================
            FRAGMENT 01: Top Header Bar (Fragmented translation -> snaps into place)
           ========================================================================= */}
        <div 
          className={`border border-[#292824] bg-[#121212] px-4 py-3 rounded-t-lg transition-all duration-700 ease-out ${
            isAssembled 
              ? 'translate-y-0 opacity-100' 
              : '-translate-y-8 -translate-x-4 opacity-50'
          } ${isHovered ? 'border-[#FF5A1F]/60' : ''}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#292824]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#292824]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A1F]/80" />
              </div>
              <span className="font-mono text-[0.68rem] text-[#F1EEE7] font-semibold tracking-wider ml-1">
                TITANIUM FEST // PRODUCTION SYSTEM
              </span>
            </div>
            <div className="flex items-center gap-2 text-[0.62rem] font-mono text-[#FF5A1F]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-ping" />
              <span>LIVE TRAFFIC</span>
            </div>
          </div>
        </div>

        {/* =========================================================================
            FRAGMENT 02: Core Metrics Dashboard (Fragmented translation -> snaps)
           ========================================================================= */}
        <div 
          className={`border-x border-[#292824] bg-[#090909] p-5 space-y-4 transition-all duration-700 delay-75 ease-out ${
            isAssembled 
              ? 'translate-x-0 opacity-100 scale-100' 
              : 'translate-x-6 scale-95 opacity-40'
          } ${isHovered ? 'border-[#FF5A1F]/60' : ''}`}
        >
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-[#121212] border border-[#292824] rounded group-hover:border-[#292824]/80 transition-colors">
              <div className="flex items-center gap-1.5 text-[0.62rem] font-mono text-[#85827A] uppercase">
                <Activity className="w-3 h-3 text-[#FF5A1F]" />
                <span>USER SIGNUPS</span>
              </div>
              <div className="text-xl md:text-2xl font-display font-bold text-[#F1EEE7] mt-1">
                13,000+
              </div>
            </div>

            <div className="p-3 bg-[#121212] border border-[#292824] rounded group-hover:border-[#292824]/80 transition-colors">
              <div className="flex items-center gap-1.5 text-[0.62rem] font-mono text-[#85827A] uppercase">
                <QrCode className="w-3 h-3 text-[#FF5A1F]" />
                <span>QR SCANS</span>
              </div>
              <div className="text-xl md:text-2xl font-display font-bold text-[#F1EEE7] mt-1">
                3,400+
              </div>
            </div>
          </div>

          {/* Real-time Crypto Ingress Telemetry Banner */}
          <div className="p-3 bg-[#121212] border border-[#292824] rounded font-mono text-[0.68rem] space-y-1.5">
            <div className="flex items-center justify-between text-[#85827A]">
              <span>INGRESS LATENCY</span>
              <span className="text-[#FF5A1F] font-bold">&lt; 42ms / PASS</span>
            </div>
            <div className="text-[#F1EEE7] truncate">
              &gt; POST /api/gate/verify [PAYU + CRYPTO HASH VALIDATED]
            </div>
          </div>
        </div>

        {/* =========================================================================
            FRAGMENT 03: Bottom Interactive Action Footer (Fragmented translation -> snaps)
           ========================================================================= */}
        <div 
          className={`border border-[#292824] bg-[#121212] px-5 py-3.5 rounded-b-lg flex items-center justify-between transition-all duration-700 delay-150 ease-out ${
            isAssembled 
              ? 'translate-y-0 opacity-100' 
              : 'translate-y-8 translate-x-4 opacity-50'
          } ${isHovered ? 'border-[#FF5A1F]/60' : ''}`}
        >
          <div className="flex items-center gap-2 text-xs font-mono text-[#85827A]">
            <Database className="w-3.5 h-3.5 text-[#FF5A1F]" />
            <span className="text-[#F1EEE7] font-semibold">FLAGSHIP PROJECT</span>
            <span className="hidden sm:inline-block text-[#85827A]">• POSTGRES / NEXT.JS</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#FF5A1F] group-hover:translate-x-1 transition-transform">
            <span>ENTER PROJECT</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        {/* Disassembly / Fragment Label Overlay (Fades out when assembled) */}
        {!isAssembled && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-[0.6rem] font-mono tracking-widest text-[#FF5A1F] bg-[#090909]/90 border border-[#FF5A1F]/40 px-2.5 py-1 rounded animate-pulse">
              [ ASSEMBLING SYSTEM INTERFACE... ]
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
