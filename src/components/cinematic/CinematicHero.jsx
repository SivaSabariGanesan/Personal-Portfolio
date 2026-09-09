// src/components/cinematic/CinematicHero.jsx
// "Sabari" Cinematic Hero: Oversized multi-line headline, tilted overlapping dashboard collage, solid + ghost CTAs

import React from 'react';
import { ArrowDown, ArrowUpRight, Activity, Terminal, Shield, Sparkles } from 'lucide-react';

export default function CinematicHero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const lenis = window.__lenis;
    if (lenis && el) lenis.scrollTo(el, { offset: -60, duration: 1.1 });
    else el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden bg-obsidian text-bone">
      {/* Subtle Background Asymmetric Grid */}
      <div className="env-grid absolute inset-0 opacity-30 pointer-events-none" />

      <div className="world-container relative z-10">
        
        {/* Top Eyebrow Tag */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan animate-ping" />
          <span className="text-[0.68rem] font-mono tracking-widest text-muted uppercase">
            FULL-STACK ARCHITECT // CS @ RAJALAKSHMI ENG COLLEGE
          </span>
        </div>

        {/* Oversized Headline with Mixed Weights */}
        <h1 className="text-display-huge font-display font-bold text-bone max-w-5xl tracking-tight mb-8">
          Full-stack engineer building <span className="text-cyan font-bold underline decoration-cyan/30 underline-offset-8">production-scale</span> systems that hold up under real traffic.
        </h1>

        {/* Subtitle / Bio Strip */}
        <p className="text-muted text-base md:text-xl max-w-2xl leading-relaxed mb-10 font-body">
          Computer Science student at REC Chennai · Website Lead for Titanium Fest (13,000+ users) · Operations Head at DEVS-REC · Creator of real-time WebSocket pipelines and intelligent systems.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4 mb-20">
          <button
            onClick={() => scrollTo('flagship')}
            className="bg-cyan text-obsidian font-display font-bold text-sm py-3.5 px-7 rounded-md flex items-center gap-2 hover:bg-white transition-all shadow-[0_0_24px_rgba(0,229,255,0.35)]"
            data-cursor="active"
          >
            <span>View work</span>
            <ArrowDown className="w-4 h-4" />
          </button>

          <a
            href="mailto:asivasabariganesan@gmail.com"
            className="border border-grid bg-surface/80 text-bone hover:border-cyan text-sm py-3.5 px-6 rounded-md font-mono transition-all flex items-center gap-2"
            data-cursor="true"
          >
            <span>Contact me</span>
            <ArrowUpRight className="w-4 h-4 text-cyan" />
          </a>
        </div>

        {/* Tilted Overlapping UI Collage (Filmbot MacBook Stack Style) */}
        <div className="relative mt-8 pt-6">
          <div className="text-[0.65rem] font-mono text-muted mb-4 tracking-widest flex items-center gap-2">
            <span>[ SYSTEM OVERVIEWS // LIVE DASHBOARDS ]</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative">
            
            {/* Card 1: Titanium Fest (Tilted Left -3deg) */}
            <div className="lg:col-span-5 transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500 border border-grid bg-surface p-5 shadow-2xl z-20">
              <div className="flex items-center justify-between border-b border-grid pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan" />
                  <span className="text-xs font-mono text-bone font-bold">TITANIUM FEST // GATE ENGINE</span>
                </div>
                <span className="text-[0.65rem] font-mono text-emerald">13,000 SIGNUPS</span>
              </div>
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 bg-obsidian border border-grid text-bone">
                  <div className="text-muted text-[0.65rem]">EVENT STREAM // QR CRYPTO INGRESS</div>
                  <div className="text-cyan font-bold mt-1">&gt; 3,400+ QR PASSES SCANNED &lt;42ms</div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[0.7rem]">
                  <div className="p-2 border border-grid bg-obsidian/60 text-muted">PAYMENTS: <span className="text-bone">1,900+</span></div>
                  <div className="p-2 border border-grid bg-obsidian/60 text-muted">UPTIME: <span className="text-emerald">100.0%</span></div>
                </div>
              </div>
            </div>

            {/* Card 2: Kiosk Web App (Center Floating Elevation) */}
            <div className="lg:col-span-4 transform lg:scale-105 z-30 border border-cyan/40 bg-surface/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(0,229,255,0.15)]">
              <div className="flex items-center justify-between border-b border-grid pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-cyan animate-pulse" />
                  <span className="text-xs font-mono text-bone font-bold">CAMPUS KIOSK // REDIS + WS</span>
                </div>
                <span className="text-[0.65rem] font-mono text-cyan">&lt;100ms LATENCY</span>
              </div>
              <div className="bg-obsidian border border-grid p-3 text-[0.7rem] font-mono space-y-1.5 text-bone">
                <div className="text-muted text-[0.65rem]">STREAM SOCKET: LIVE</div>
                <div className="text-emerald">✓ TX_AUTH: RAZORPAY SETTLED</div>
                <div className="text-muted">&gt; REDIS CACHE QUEUE: 0 DROPPED</div>
              </div>
            </div>

            {/* Card 3: AI Travel Planner (Tilted Right +3deg) */}
            <div className="lg:col-span-3 transform lg:rotate-3 hover:rotate-0 transition-transform duration-500 border border-grid bg-surface p-5 shadow-2xl z-10">
              <div className="flex items-center justify-between border-b border-grid pb-3 mb-4">
                <span className="text-xs font-mono text-bone font-bold">AI TRAVEL // GEMINI</span>
                <span className="text-[0.65rem] font-mono text-muted">FLUTTER + NODE</span>
              </div>
              <div className="p-3 bg-obsidian border border-grid text-xs font-mono text-muted space-y-1">
                <div className="text-bone font-bold">Day-by-Day Dynamic Maps</div>
                <div className="text-cyan text-[0.65rem]">BYOK API Key Architecture</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
