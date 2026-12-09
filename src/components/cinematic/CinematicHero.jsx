// src/components/cinematic/CinematicHero.jsx
// Signature "Developer System" Hero Experience for SSG (Siva Sabari Ganesan)
// Stages: SYSTEM WAKE -> INTERACTIVE SIGNAL -> SYSTEM BUILDS HERO -> IDENTITY & SIGNATURE PROJECT

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowDown, ArrowUpRight, ShieldCheck, Activity, Terminal, Sparkles, Layers } from 'lucide-react';
import { gsap, ScrollTrigger } from '../../lib/scroll';
import { useAchievements } from '../../lib/achievements';
import { useKonami } from '../../lib/konami';
import SystemSignalCore from './SystemSignalCore';
import SignatureProjectObject from './SignatureProjectObject';

const TECHNICAL_TOKENS = ['SYSTEMS', 'PRODUCTS', 'AI', 'REAL-TIME', 'AUTOMATION'];

export default function CinematicHero() {
  // Stages:
  // 0: SYSTEM WAKE (Minimal "SSG / SYSTEM 01" viewport)
  // 1: SIGNAL ACTIVE (Interactive vector signal core awakens)
  // 2: BUILD PHASE (Letters assemble: S -> SS -> SSG, fragmented technical words converge)
  // 3: IDENTITY & RESOLVED STATE (Full identity + Assembled Titanium Fest project + Metadata)
  const [stage, setStage] = useState(0);
  const [isSkipped, setIsSkipped] = useState(false);
  const [isKonamiActive, setIsKonamiActive] = useState(false);
  const [konamiMessage, setKonamiMessage] = useState('');
  
  // Parallax pointer tracking
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [pointerVelocity, setPointerVelocity] = useState(0);

  // References
  const sectionRef = useRef(null);
  const heroContentRef = useRef(null);
  const projectAnchorRef = useRef(null);
  const lastMouseRef = useRef({ x: 0, y: 0, time: Date.now() });
  const animTimelineRef = useRef(null);

  const { unlock } = useAchievements();

  // ---------------------------------------------------------------------------
  // Accessibility: Skip to Resolved State
  // ---------------------------------------------------------------------------
  const skipToFinal = useCallback(() => {
    if (animTimelineRef.current) animTimelineRef.current.progress(1);
    setStage(3);
    setIsSkipped(true);
    unlock?.('WORLD_CITIZEN');
  }, [unlock]);

  // ---------------------------------------------------------------------------
  // Easter Egg: Enhanced Konami Code Experience
  // ---------------------------------------------------------------------------
  useKonami(() => {
    setIsKonamiActive(true);
    setKonamiMessage('[ OVERRIDE DETECTED: KERNEL RECONFIGURED // SIVA SABARI GANESAN // DEV_CORE_UNLOCKED ]');
    unlock?.('NIGHT_BUILDER');

    // Trigger visual pulse on root
    const body = document.body;
    body.style.transition = 'filter 0.3s ease';
    body.style.filter = 'contrast(1.2) hue-rotate(10deg)';

    const timer = setTimeout(() => {
      setIsKonamiActive(false);
      setKonamiMessage('');
      body.style.filter = '';
    }, 2800);

    return () => clearTimeout(timer);
  });

  // ---------------------------------------------------------------------------
  // Mouse Movement & Physics
  // ---------------------------------------------------------------------------
  useEffect(() => {
    let frameId;

    const handlePointerMove = (e) => {
      // Auto-wake if on stage 0
      if (stage === 0 && !isSkipped) {
        setStage(1);
      }

      const { innerWidth, innerHeight } = window;
      const x = e.clientX - innerWidth / 2;
      const y = e.clientY - innerHeight / 2;

      // Calculate velocity
      const now = Date.now();
      const dt = Math.max(now - lastMouseRef.current.time, 16);
      const dist = Math.hypot(e.clientX - lastMouseRef.current.x, e.clientY - lastMouseRef.current.y);
      const velocity = Math.min(dist / dt, 5);

      lastMouseRef.current = { x: e.clientX, y: e.clientY, time: now };

      setPointerOffset({ x, y });
      setPointerVelocity(velocity);
    };

    const handleScrollOrTouch = () => {
      if (stage === 0 && !isSkipped) {
        setStage(1);
      }
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScrollOrTouch, { passive: true });
    window.addEventListener('touchstart', handleScrollOrTouch, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('scroll', handleScrollOrTouch);
      window.removeEventListener('touchstart', handleScrollOrTouch);
      cancelAnimationFrame(frameId);
    };
  }, [stage, isSkipped]);

  // ---------------------------------------------------------------------------
  // GSAP Progressive Stage Progression (SYSTEM -> SIGNAL -> BUILD -> IDENTITY)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      skipToFinal();
      return;
    }

    // Auto-wake timer if user hasn't moved pointer within 800ms
    const wakeTimer = setTimeout(() => {
      if (stage === 0) setStage(1);
    }, 800);

    // Build timeline when stage becomes >= 1
    if (stage === 1 && !isSkipped) {
      const tl = gsap.timeline({
        onComplete: () => {
          setStage(3);
        }
      });
      animTimelineRef.current = tl;

      // Step 1: Signal wakes & stabilizes (600ms)
      tl.to({}, { duration: 0.6, onComplete: () => setStage(2) })
        // Step 2: Fragmented words emerge and converge (900ms)
        .to('.tech-token', {
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.5,
          ease: 'power2.out',
        })
        .to('.tech-token', {
          scale: 0.8,
          opacity: 0.4,
          duration: 0.4,
          ease: 'power2.in',
        })
        // Step 3: Typography builds and resolves into final state
        .to({}, { duration: 0.3, onComplete: () => setStage(3) });
    }

    return () => {
      clearTimeout(wakeTimer);
      if (animTimelineRef.current) animTimelineRef.current.kill();
    };
  }, [stage, isSkipped, skipToFinal]);

  // ---------------------------------------------------------------------------
  // GSAP ScrollTrigger: Parallax separation & seamless transition into Project
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const section = sectionRef.current;
    const heroContent = heroContentRef.current;
    if (!section || !heroContent) return;

    const ctx = gsap.context(() => {
      gsap.to(heroContent, {
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
        y: 120,
        opacity: 0.15,
        scale: 0.96,
        ease: 'none',
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // ---------------------------------------------------------------------------
  // Smooth Navigation
  // ---------------------------------------------------------------------------
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const lenis = window.__lenis;
    if (lenis && el) lenis.scrollTo(el, { offset: -60, duration: 1.1 });
    else el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnterProject = () => {
    unlock?.('DEEP_DIVE');
    scrollTo('flagship');
  };

  const isResolved = stage >= 3 || isSkipped;
  const isBuilding = stage >= 2 || isSkipped;

  return (
    <section 
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen bg-[#090909] text-[#F1EEE7] overflow-hidden flex flex-col justify-between pt-24 pb-12 select-none"
    >
      {/* =========================================================================
          LAYER 01: Precision Matrix Grid & Technical Perimeter Markers
         ========================================================================= */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: `
            linear-gradient(#292824 1px, transparent 1px),
            linear-gradient(90deg, #292824 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          transform: `translate3d(${pointerOffset.x * 0.015}px, ${pointerOffset.y * 0.015}px, 0)`,
        }}
      />

      {/* Top Corner Technical Coordinates */}
      <div className="world-container relative z-20 flex items-center justify-between text-[0.62rem] font-mono text-[#85827A] pt-4">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-pulse" />
          <span>SSG_SYS // V4.2 [STAGE: 0{Math.min(stage + 1, 4)}]</span>
        </div>
        
        {/* Skip Reveal Shortcut */}
        {!isResolved && (
          <button 
            onClick={skipToFinal}
            className="border border-[#292824] bg-[#121212]/80 hover:border-[#FF5A1F] hover:text-[#F1EEE7] px-2.5 py-1 text-[0.6rem] tracking-wider transition-colors backdrop-blur-sm"
          >
            [ SKIP TO SYSTEM // ESC ]
          </button>
        )}

        <div className="hidden sm:flex items-center gap-4 text-[#85827A]">
          <span>LOC: 13.0827° N, 80.2707° E</span>
          <span className="text-[#FF5A1F] font-semibold">CHENNAI, IN</span>
        </div>
      </div>

      {/* =========================================================================
          STAGE 01 & 02: MINIMAL SYSTEM WAKE / SIGNAL INITIALIZATION VIEWPORT
         ========================================================================= */}
      {stage === 0 && !isSkipped && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none">
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-display font-display font-bold tracking-tighter text-[#F1EEE7]">
              SSG
            </h2>
            <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#85827A] tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-ping" />
              <span>SYSTEM / 01 // MOVE TO INITIALIZE</span>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          EASTER EGG BANNER OVERLAY (KONAMI OVERRIDE)
         ========================================================================= */}
      {isKonamiActive && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 bg-[#121212] border border-[#FF5A1F] text-[#FF5A1F] font-mono text-xs px-4 py-2 shadow-[0_0_24px_rgba(255,90,31,0.4)] animate-bounce">
          {konamiMessage}
        </div>
      )}

      {/* =========================================================================
          MAIN HERO SYSTEM CONTENT (LAYERS 02, 03, 04, 05)
         ========================================================================= */}
      <div 
        ref={heroContentRef} 
        className={`world-container relative z-10 w-full my-auto transition-opacity duration-700 ${
          stage > 0 || isSkipped ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* -------------------------------------------------------------------
              LEFT COLUMN: Developer Identity & System Assembly
             ------------------------------------------------------------------- */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* System Status Eyebrow */}
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
              <span className="font-mono text-[0.68rem] tracking-widest text-[#85827A] uppercase">
                SIVA SABARI GANESAN // RAJALAKSHMI ENG COLLEGE [REC CSE]
              </span>
            </div>

            {/* Typography Assembler */}
            <div className="space-y-3">
              <div className="overflow-hidden">
                <h1 className="text-display font-display font-bold text-[#F1EEE7] tracking-tight leading-[0.92]">
                  {isResolved ? (
                    <>
                      <span>SSG</span>
                      <span className="block text-4xl sm:text-5xl md:text-6xl text-[#85827A] mt-2">
                        SOFTWARE DEVELOPER
                      </span>
                    </>
                  ) : (
                    <span className="text-[#FF5A1F]">
                      {stage === 1 ? 'S_' : stage === 2 ? 'SSG_' : 'SSG'}
                    </span>
                  )}
                </h1>
              </div>

              {/* Fragmented Technical Keywords (Stage 2 Assembly) */}
              {!isResolved && isBuilding && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {TECHNICAL_TOKENS.map((token, idx) => (
                    <span 
                      key={token}
                      className="tech-token text-[0.65rem] font-mono border border-[#292824] bg-[#121212] px-2 py-0.5 text-[#FF5A1F] rounded opacity-0 scale-75"
                    >
                      +{token}
                    </span>
                  ))}
                </div>
              )}

              {/* Supporting Developer Statement */}
              <div className={`transition-all duration-700 ${isResolved ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
                <p className="text-base sm:text-lg text-[#85827A] font-body leading-relaxed max-w-lg">
                  I build <span className="text-[#F1EEE7] font-medium">systems</span>,{' '}
                  <span className="text-[#F1EEE7] font-medium">products</span> and{' '}
                  <span className="text-[#F1EEE7] font-medium">experiments</span>.
                </p>
              </div>
            </div>

            {/* Structured Developer Metadata Grid */}
            <div 
              className={`border-t border-[#292824] pt-5 transition-all duration-700 delay-100 ${
                isResolved ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs font-mono">
                <div>
                  <span className="text-[#85827A] block text-[0.62rem] uppercase tracking-wider">SELECTED WORK</span>
                  <button 
                    onClick={handleEnterProject}
                    className="text-[#F1EEE7] hover:text-[#FF5A1F] transition-colors font-medium flex items-center gap-1 mt-0.5"
                  >
                    <span>FEATURED SYSTEMS (3)</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#FF5A1F]" />
                  </button>
                </div>

                <div>
                  <span className="text-[#85827A] block text-[0.62rem] uppercase tracking-wider">CURRENTLY BUILDING</span>
                  <span className="text-[#F1EEE7] font-medium block mt-0.5">AI VIDEO PLATFORM</span>
                </div>

                <div>
                  <span className="text-[#85827A] block text-[0.62rem] uppercase tracking-wider">LOCATION</span>
                  <span className="text-[#F1EEE7] font-medium block mt-0.5">CHENNAI, INDIA</span>
                </div>

                <div>
                  <span className="text-[#85827A] block text-[0.62rem] uppercase tracking-wider">STATUS</span>
                  <span className="text-[#FF5A1F] font-medium flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-ping" />
                    <span>AVAILABLE FOR HIRE</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div 
              className={`flex flex-wrap items-center gap-4 pt-2 transition-all duration-700 delay-150 ${
                isResolved ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <button
                onClick={handleEnterProject}
                className="bg-[#FF5A1F] text-[#090909] font-display font-bold text-xs sm:text-sm py-3 px-6 rounded flex items-center gap-2 hover:bg-[#F1EEE7] transition-all shadow-[0_0_24px_rgba(255,90,31,0.3)]"
                data-cursor="active"
                data-cursor-text="EXPLORE"
              >
                <span>Enter Work</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <a
                href="mailto:asivasabariganesan@gmail.com"
                className="border border-[#292824] bg-[#121212] hover:border-[#FF5A1F] text-[#F1EEE7] text-xs sm:text-sm py-3 px-5 rounded font-mono transition-all flex items-center gap-2"
                data-cursor="true"
              >
                <span>Contact</span>
                <ArrowUpRight className="w-4 h-4 text-[#FF5A1F]" />
              </a>
            </div>

          </div>

          {/* -------------------------------------------------------------------
              RIGHT COLUMN: Interactive System Signal Core & Signature Project Object
             ------------------------------------------------------------------- */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[440px]">
            
            {/* Interactive System Core Node */}
            <div className="relative z-10 mb-4">
              <SystemSignalCore 
                stage={stage}
                isEasterEgg={isKonamiActive}
                pointerOffset={pointerOffset}
                pointerVelocity={pointerVelocity}
                onSignalTrigger={(action) => {
                  if (action === 'SIGNAL_PULSE') unlock?.('WORLD_CITIZEN');
                }}
              />
            </div>

            {/* Signature Flagship Project (Titanium Fest Assembled Interface) */}
            <div className="w-full relative z-20">
              <SignatureProjectObject 
                isAssembled={isResolved}
                pointerOffset={pointerOffset}
                onEnterProject={handleEnterProject}
              />
            </div>

          </div>

        </div>
      </div>

      {/* =========================================================================
          BOTTOM TRANSITION BRIDGE (HERO -> FLAGSHIP PROJECT SEAMLESS PORTAL)
         ========================================================================= */}
      <div 
        ref={projectAnchorRef}
        onClick={handleEnterProject}
        className="world-container relative z-20 border-t border-[#292824] pt-4 flex items-center justify-between cursor-pointer group hover:border-[#FF5A1F] transition-colors"
        data-cursor="active"
        data-cursor-text="SCROLL DOWN"
      >
        <div className="flex items-center gap-3">
          <span className="text-[0.62rem] font-mono text-[#FF5A1F] font-bold">01 //</span>
          <span className="text-xs font-mono text-[#85827A] group-hover:text-[#F1EEE7] uppercase tracking-wider transition-colors">
            FEATURED SHOWCASE: <strong className="text-[#F1EEE7]">PRODUCTION SYSTEMS & ARCHITECTURE</strong>
          </span>
        </div>

        <div className="flex items-center gap-2 text-[0.65rem] font-mono text-[#85827A] group-hover:text-[#FF5A1F] transition-colors">
          <span>SCROLL TO ENTER</span>
          <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
        </div>
      </div>

    </section>
  );
}
