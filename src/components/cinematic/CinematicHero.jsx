// src/components/cinematic/CinematicHero.jsx
// Hero Section with Git-Diff Reveal Sequence + Subhead + Tools Row + Live GitHub Heatmap + Tilted Collage + CTAs

import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Activity, Smartphone, Code2 } from 'lucide-react';
import { TECH_ICONS } from './TechIcons';
import GithubHeatmap from './GithubHeatmap';

const OLD_LINE = "Hi, I'm a full-stack developer.";
const NEW_LINE = "I build things end-to-end — from database to UI.";
const SUBHEAD = "CS student · Full-stack developer · Building things that ship.";

export default function CinematicHero() {
  // Phase state machine:
  // 0: Initial typing old line
  // 1: Pause after old line
  // 2: Old line marked as removed (- and strikethrough)
  // 3: Typing new line (+)
  // 4: Pause after new line
  // 5: Morphing into final headline & subhead
  // 6: Tools row & GitHub graph fade in (~400ms after headline)
  // 7: Final state with CTAs fully resolved
  const [phase, setPhase] = useState(0);
  const [typedOld, setTypedOld] = useState('');
  const [typedNew, setTypedNew] = useState('');
  const [isSkipped, setIsSkipped] = useState(false);
  
  const timerRef = useRef(null);

  // Jump straight to final state (for skip or prefers-reduced-motion)
  const skipToFinal = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setTypedOld(OLD_LINE);
    setTypedNew(NEW_LINE);
    setPhase(7);
    setIsSkipped(true);
  };

  useEffect(() => {
    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      skipToFinal();
      return;
    }

    let currentTimeout;

    // Phase 0: Type out old line
    if (phase === 0) {
      if (typedOld.length < OLD_LINE.length) {
        currentTimeout = setTimeout(() => {
          setTypedOld(OLD_LINE.slice(0, typedOld.length + 1));
        }, 40);
      } else {
        // Pause 600ms after old line
        currentTimeout = setTimeout(() => {
          setPhase(2);
        }, 600);
      }
    }

    // Phase 2: Old line marked as removed (- and strikethrough)
    else if (phase === 2) {
      currentTimeout = setTimeout(() => {
        setPhase(3); // Start typing new line
      }, 300);
    }

    // Phase 3: Type out new line
    else if (phase === 3) {
      if (typedNew.length < NEW_LINE.length) {
        currentTimeout = setTimeout(() => {
          setTypedNew(NEW_LINE.slice(0, typedNew.length + 1));
        }, 30);
      } else {
        // Pause 500ms after new line
        currentTimeout = setTimeout(() => {
          setPhase(5); // Start morphing transition
        }, 500);
      }
    }

    // Phase 5: Morph into final headline & reveal collage/subhead
    else if (phase === 5) {
      currentTimeout = setTimeout(() => {
        setPhase(6); // Reveal tools row & github graph (~400ms delay)
      }, 450);
    }

    // Phase 6: Settle tools & reveal CTAs
    else if (phase === 6) {
      currentTimeout = setTimeout(() => {
        setPhase(7); // Final state
      }, 350);
    }

    timerRef.current = currentTimeout;
    return () => clearTimeout(currentTimeout);
  }, [phase, typedOld, typedNew]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const lenis = window.__lenis;
    if (lenis && el) lenis.scrollTo(el, { offset: -60, duration: 1.1 });
    else el?.scrollIntoView({ behavior: 'smooth' });
  };

  const isFinal = phase >= 5 || isSkipped;
  const isToolsVisible = phase >= 6 || isSkipped;
  const isComplete = phase >= 7 || isSkipped;

  return (
    <section 
      id="hero" 
      onClick={!isComplete ? skipToFinal : undefined}
      className="relative min-h-[95vh] pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-obsidian text-bone select-none cursor-default flex flex-col justify-center"
    >
      {/* Background Matrix Grid */}
      <div className="env-grid absolute inset-0 opacity-30 pointer-events-none" />

      {/* Skip indicator hint during typing sequence */}
      {!isComplete && (
        <div className="absolute top-24 right-6 text-[0.62rem] font-mono text-muted/60 border border-grid px-2.5 py-1 bg-surface/60 backdrop-blur-sm z-30 animate-pulse">
          CLICK ANYWHERE TO SKIP REVEAL [ESC / TAP]
        </div>
      )}

      <div className="world-container relative z-10 w-full">
        
        {/* Eyebrow System Badge */}
        <div 
          className={`flex items-center gap-3 mb-5 transition-all duration-700 ${
            isFinal ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-cyan animate-ping" />
          <span className="text-[0.68rem] font-mono tracking-widest text-muted uppercase">
            FULL-STACK DEVELOPER // CHENNAI, IN [REC CSE]
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Headline, Subhead, Tools Row, GitHub Heatmap & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Morphing Git Diff Container */}
            <div className="relative min-h-[140px] md:min-h-[190px] flex flex-col justify-center">
              
              {/* --- 1. MONOSPACE GIT DIFF STAGE (Active during phases 0 - 4) --- */}
              {!isFinal && (
                <div className="font-mono text-sm md:text-base space-y-3 bg-[#0E1117] border border-[#30363D] p-5 rounded-md shadow-2xl backdrop-blur-md">
                  
                  {/* Git Diff Header Gutter */}
                  <div className="flex items-center justify-between border-b border-[#21262D] pb-2 text-[0.65rem] text-[#8B949E]">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-3.5 h-3.5 text-cyan" />
                      <span>diff --git a/engineer/hero.ts b/engineer/hero.ts</span>
                    </div>
                    <span>@@ -1,1 +1,1 @@</span>
                  </div>

                  {/* Removed Diff Line (-) */}
                  <div 
                    className={`flex items-start gap-3 transition-all duration-300 ${
                      phase >= 2 
                        ? 'bg-[#F85149]/15 text-[#F85149] line-through opacity-40' 
                        : 'text-[#C9D1D9]'
                    }`}
                  >
                    <span className="select-none font-bold text-[#F85149] w-4 text-center">
                      {phase >= 2 ? '-' : ' '}
                    </span>
                    <span className="break-words">
                      {typedOld}
                      {phase === 0 && <span className="inline-block w-2 h-4 bg-cyan ml-1 animate-pulse" />}
                    </span>
                  </div>

                  {/* Added Diff Line (+) */}
                  {phase >= 2 && (
                    <div className="flex items-start gap-3 bg-[#3FB950]/15 text-[#3FB950] transition-opacity duration-300">
                      <span className="select-none font-bold text-[#3FB950] w-4 text-center">+</span>
                      <span className="break-words font-medium">
                        {typedNew}
                        {phase === 3 && <span className="inline-block w-2 h-4 bg-[#3FB950] ml-1 animate-pulse" />}
                      </span>
                    </div>
                  )}

                </div>
              )}

              {/* --- 2. FINAL MORPHED HERO HEADLINE (Reveals in Phase 5+) --- */}
              <div 
                className={`transition-all duration-700 ease-out transform ${
                  isFinal 
                    ? 'opacity-100 translate-y-0 scale-100' 
                    : 'opacity-0 translate-y-4 scale-95 pointer-events-none absolute inset-0'
                }`}
              >
                <h1 className="text-display-huge font-display font-bold text-bone tracking-tight leading-[0.94]">
                  I build things <span className="text-cyan underline decoration-cyan/30 underline-offset-8">end-to-end</span> — from database to UI.
                </h1>
              </div>

            </div>

            {/* Subhead Line */}
            <div 
              className={`transition-all duration-700 delay-100 ${
                isFinal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
              }`}
            >
              <p className="text-muted text-base md:text-lg font-body leading-relaxed max-w-xl">
                {SUBHEAD}
              </p>
            </div>

            {/* --- NEW: TOOLS ROW & GITHUB CONTRIBUTION GRAPH --- */}
            <div 
              className={`space-y-4 pt-1 transition-all duration-700 ${
                isToolsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
            >
              {/* a) Tools Row (Grayscale icons with hover color & glow) */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[0.62rem] font-mono uppercase tracking-widest text-muted/80">
                  Tools I reach for:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {TECH_ICONS.map((tech) => (
                    <div
                      key={tech.name}
                      title={tech.name}
                      className="p-1.5 border border-grid/60 bg-surface/70 rounded text-muted hover:text-bone hover:border-cyan/50 hover:bg-surface transition-all duration-200 group"
                      data-cursor="true"
                    >
                      <div 
                        className="grayscale group-hover:grayscale-0 transition-all duration-200"
                        style={{ color: 'currentColor' }}
                      >
                        {tech.icon}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* b) GitHub Contribution Heatmap Widget */}
              <div className="pt-1">
                <GithubHeatmap />
              </div>
            </div>

            {/* CTA Buttons (Fade in Last) */}
            <div 
              className={`flex flex-wrap items-center gap-4 pt-3 transition-all duration-700 ${
                isComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
            >
              <button
                onClick={() => scrollTo('flagship')}
                className="bg-cyan text-obsidian font-display font-bold text-sm py-3 px-6 rounded-md flex items-center gap-2 hover:bg-white transition-all shadow-[0_0_24px_rgba(0,229,255,0.35)]"
                data-cursor="active"
              >
                <span>View Work</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <a
                href="mailto:asivasabariganesan@gmail.com"
                className="border border-grid bg-surface/80 text-bone hover:border-cyan text-sm py-3 px-5 rounded-md font-mono transition-all flex items-center gap-2"
                data-cursor="true"
              >
                <span>Contact</span>
                <ArrowUpRight className="w-4 h-4 text-cyan" />
              </a>
            </div>

          </div>

          {/* Right Column: Tilted / Overlapping Collage of Dashboard Screenshots */}
          <div className="lg:col-span-5 relative">
            <div 
              className={`space-y-4 relative transition-all duration-800 delay-150 ${
                isFinal 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 translate-x-12 pointer-events-none'
              }`}
            >
              
              {/* Card 1: Titanium Fest (Tilted -4deg) */}
              <div 
                className="transform lg:-rotate-4 hover:rotate-0 transition-transform duration-500 border border-grid bg-surface p-5 rounded-lg shadow-2xl relative z-20"
              >
                <div className="flex items-center justify-between border-b border-grid pb-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan" />
                    <span className="text-xs font-mono text-bone font-bold">TITANIUM FEST GATE PASS</span>
                  </div>
                  <span className="text-[0.65rem] font-mono text-emerald font-semibold">13,000 SIGNUPS</span>
                </div>
                <div className="p-3 bg-obsidian border border-grid rounded font-mono text-xs text-bone space-y-1.5">
                  <div className="text-muted text-[0.68rem]">QR CRYPTO INGRESS STREAM</div>
                  <div className="text-cyan font-bold">&gt; 3,400+ QR PASSES VALIDATED &lt;42ms</div>
                </div>
              </div>

              {/* Card 2: Campus Kiosk (Tilted +2deg with negative margin overlap) */}
              <div 
                className="transform lg:rotate-2 lg:-mt-6 hover:rotate-0 transition-transform duration-500 border border-cyan/40 bg-surface/95 p-5 rounded-lg shadow-[0_20px_40px_rgba(0,0,0,0.8),0_0_24px_rgba(0,229,255,0.15)] relative z-30"
              >
                <div className="flex items-center justify-between border-b border-grid pb-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    <Activity className="w-3.5 h-3.5 text-cyan animate-pulse" />
                    <span className="text-xs font-mono text-bone font-bold">CAMPUS KIOSK // REDIS + WS</span>
                  </div>
                  <span className="text-[0.65rem] font-mono text-cyan font-semibold">&lt;100ms LATENCY</span>
                </div>
                <div className="p-3 bg-obsidian border border-grid rounded font-mono text-xs space-y-1 text-bone">
                  <div className="text-emerald font-semibold">✓ RAZORPAY TX_VERIFIED</div>
                  <div className="text-muted text-[0.68rem]">&gt; QUEUE BUFFER: 0 DROPPED PACKETS</div>
                </div>
              </div>

              {/* Card 3: AI Travel Planner (Tilted -1deg with overlap) */}
              <div 
                className="transform lg:-rotate-1 lg:-mt-4 hover:rotate-0 transition-transform duration-500 border border-grid bg-surface p-4 rounded-lg shadow-xl relative z-10"
              >
                <div className="flex items-center justify-between border-b border-grid pb-2 mb-2 font-mono text-xs">
                  <span className="text-bone font-bold">AI TRAVEL PLANNER</span>
                  <span className="text-[0.65rem] text-muted">FLUTTER + GEMINI</span>
                </div>
                <div className="text-xs font-mono text-muted">
                  Dynamic Day-by-Day Maps · BYOK Architecture
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
