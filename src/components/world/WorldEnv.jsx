// src/components/world/WorldEnv.jsx
// Filmbot-Inspired Hero Stage — Editorial Typography + 3D Optical Lens + Feature Suite Table + Performance Diagram
// Rebirth of high-concurrency systems and resilient full-stack architecture

import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../../lib/scroll';
import { useWorld } from '../../lib/world';
import Lens3DScene from '../Lens3DScene';
import { ArrowDown, ArrowUpRight, Sparkles, Check, Activity, ShieldCheck, Zap } from 'lucide-react';

const FEATURE_LIST = [
  'High-Concurrency QR Pass Verification Engine',
  'Sub-100ms WebSocket & Redis Pub/Sub Pipelines',
  '4-Tier Role-Based Access Control (RBAC)',
  'Zero-Downtime Payment Gateway Webhooks (PayU / Razorpay)',
  'Containerized Microservices (Docker / FastAPI)',
  'PostgreSQL ACID Relational Schema Design',
];

export default function WorldEnv({ onOpenRecruiter }) {
  const sectionRef   = useRef(null);
  const headlineRef  = useRef(null);
  const subRef       = useRef(null);
  const ctaRef       = useRef(null);
  const statsRef     = useRef(null);

  const { markVisited } = useWorld();

  // Entrance GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      // Headline lines
      const headlineLines = headlineRef.current?.querySelectorAll('.line-reveal-inner');
      if (headlineLines?.length) {
        tl.fromTo(headlineLines,
          { y: '108%' },
          { y: '0%', duration: 0.95, stagger: 0.08, ease: 'power4.out' }
        );
      }

      tl.fromTo(subRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
        '-=0.4'
      )
      .fromTo(ctaRef.current?.children ? Array.from(ctaRef.current.children) : [],
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out' },
        '-=0.3'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mark visited on scroll enter
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top center',
      onEnter: () => markVisited('world'),
    });
    return () => trigger.kill();
  }, [markVisited]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const lenis = window.__lenis;
    if (lenis && el) lenis.scrollTo(el, { offset: -70, duration: 1.2 });
    else el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="world"
      className="world-section relative flex flex-col justify-center pt-28 pb-20 overflow-hidden bg-obsidian text-bone"
    >
      {/* Background Matrix Lines */}
      <div className="env-grid absolute inset-0 pointer-events-none opacity-40" />

      {/* Main Hero Stage */}
      <div className="world-container relative z-10 my-auto">
        
        {/* Filmbot Micro-Line with Corner Frame */}
        <div className="flex items-center justify-center mb-8">
          <div className="relative border border-grid bg-surface/80 px-4 py-1.5 flex items-center gap-3 backdrop-blur-md">
            {/* Filmbot Corner Brackets */}
            <span className="absolute -top-1 -left-1 text-cyan font-mono text-[0.65rem] leading-none">┌</span>
            <span className="absolute -top-1 -right-1 text-cyan font-mono text-[0.65rem] leading-none">┐</span>
            <span className="absolute -bottom-1 -left-1 text-cyan font-mono text-[0.65rem] leading-none">└</span>
            <span className="absolute -bottom-1 -right-1 text-cyan font-mono text-[0.65rem] leading-none">┘</span>

            <span className="text-[0.62rem] font-mono tracking-widest text-muted uppercase">
              EMPOWER YOUR ARCHITECTURE
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-ping" />
            <span className="text-[0.62rem] font-mono tracking-widest text-cyan font-bold uppercase">
              SCALE WITHOUT COMPROMISE
            </span>
          </div>
        </div>

        {/* Stage Grid: Left Narrative + Right 3D Lens Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Filmbot Editorial Headline */}
          <div className="lg:col-span-7">
            <div className="text-sys text-cyan mb-3 tracking-widest uppercase">
              ENGINEERING FOR THE NEW ERA OF
            </div>

            {/* Headline */}
            <h1
              ref={headlineRef}
              className="mb-6 select-none"
              style={{ perspective: '1000px' }}
            >
              <span className="line-reveal block">
                <span className="line-reveal-inner font-display font-bold text-bone text-[clamp(2.6rem,5.5vw,5.2rem)] leading-[0.96] tracking-[-0.03em] block">
                  HIGH-CONCURRENCY
                </span>
              </span>
              <span className="line-reveal block">
                <span className="line-reveal-inner font-display font-bold text-cyan text-[clamp(2.6rem,5.5vw,5.2rem)] leading-[0.96] tracking-[-0.03em] block drop-shadow-[0_0_30px_rgba(0,229,255,0.25)]">
                  DIGITAL WORLDS.
                </span>
              </span>
            </h1>

            {/* Editorial Paragraph */}
            <p
              ref={subRef}
              className="mb-8 text-body text-bone/85 text-sm md:text-base max-w-xl leading-relaxed"
            >
              More than a developer — a systems partner. I build distributed web architectures, sub-second event pipelines serving 13,000+ users, and reactive interfaces designed for flawless execution.
            </p>

            {/* Action Buttons */}
            <div ref={ctaRef} className="flex flex-wrap items-center gap-3.5 mb-10">
              <button
                onClick={() => scrollTo('projects')}
                className="btn-world text-xs py-2.5 px-5 flex items-center gap-2"
                data-cursor="active"
              >
                <span>[ EXPLORE WORLDS ]</span>
                <ArrowDown className="w-3.5 h-3.5 text-cyan" />
              </button>

              <button
                onClick={() => scrollTo('skills')}
                className="btn-ghost text-xs py-2.5 px-4 font-mono"
                data-cursor="true"
              >
                SYSTEM TOPOLOGY
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="btn-ghost text-xs py-2.5 px-4 font-mono text-cyan"
                data-cursor="true"
              >
                INITIALIZE CONTACT
              </button>
            </div>

          </div>

          {/* Right Column: 3D Optical Lens Core Stage */}
          <div className="lg:col-span-5 relative">
            <div className="relative border border-grid bg-surface/50 p-2 backdrop-blur-md group hover:border-cyan/60 transition-all shadow-2xl">
              {/* Corner Brackets */}
              <span className="absolute -top-1.5 -left-1.5 text-cyan font-mono text-xs">┌</span>
              <span className="absolute -top-1.5 -right-1.5 text-cyan font-mono text-xs">┐</span>
              <span className="absolute -bottom-1.5 -left-1.5 text-cyan font-mono text-xs">└</span>
              <span className="absolute -bottom-1.5 -right-1.5 text-cyan font-mono text-xs">┘</span>

              <Lens3DScene className="h-[420px]" />
            </div>
          </div>

        </div>

        {/* Filmbot-Inspired Feature Matrix Suite & Performance Metrics */}
        <div className="mt-16 pt-12 border-t border-grid grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Feature Matrix Table */}
          <div className="lg:col-span-7 border border-grid bg-surface/60 p-6">
            <div className="flex items-center justify-between border-b border-grid pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan" />
                <span className="text-sys text-bone">ENGINEERED CAPABILITY SUITE</span>
              </div>
              <span className="text-coord text-emerald font-mono">ALL MODULES ACTIVE</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FEATURE_LIST.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2 bg-obsidian/60 border border-grid/50">
                  <Check className="w-3.5 h-3.5 text-cyan shrink-0 mt-0.5" />
                  <span className="text-xs font-mono text-bone/90">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Performance Diagram */}
          <div className="lg:col-span-5 border border-grid bg-surface/60 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-grid pb-3">
              <div className="text-sys text-cyan">LATENCY &amp; THROUGHPUT DIAGRAM</div>
              <span className="text-coord">BENCHMARK 2026</span>
            </div>

            <div className="space-y-3 pt-1">
              <div>
                <div className="flex justify-between text-xs font-mono text-bone mb-1">
                  <span>Real-Time &amp; High-Concurrency Pipeline</span>
                  <span className="text-cyan font-bold">&lt;42ms (98% Optimized)</span>
                </div>
                <div className="w-full bg-obsidian h-2 border border-grid">
                  <div className="bg-cyan h-full w-[98%] shadow-[0_0_10px_rgba(0,229,255,0.6)]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-muted mb-1">
                  <span>Standard Polling / Non-Cached Pipeline</span>
                  <span className="text-muted">&gt;380ms (Baseline)</span>
                </div>
                <div className="w-full bg-obsidian h-2 border border-grid">
                  <div className="bg-muted/40 h-full w-[38%]" />
                </div>
              </div>
            </div>

            <div className="text-[0.65rem] text-muted font-mono pt-2 border-t border-grid text-right">
              *Real-world validated across 13,000+ student transactions
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Scroll Telemetry Cue */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 pointer-events-none select-none">
        <div className="text-[0.6rem] font-mono tracking-widest text-muted">SCROLL TO DISCOVER</div>
        <div className="w-px h-6 bg-cyan/70 animate-bounce" />
      </div>
    </section>
  );
}
