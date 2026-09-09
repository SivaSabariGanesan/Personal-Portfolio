// src/components/world/WorldEnv.jsx
// Peak Hero World Environment — 3D Optical Gyroscopic Core + Holographic HUD + Reactive Grid
// Features rolling stats counters, real-time availability beacon, and perspective typography

import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../../lib/scroll';
import { useWorld } from '../../lib/world';
import Lens3DScene from '../Lens3DScene';
import { ArrowDown, Sparkles, Terminal, Activity, Send } from 'lucide-react';

// Generates SVG coordinate labels for the mathematical background grid
function GridCoords() {
  const labels = [];
  for (let row = 1; row <= 5; row++) {
    for (let col = 1; col <= 8; col++) {
      const x = (col / 8) * 100;
      const y = (row / 5) * 100;
      const lat = (12.9 + row * 2.3).toFixed(1);
      const lng = (80.2 + col * 1.1).toFixed(1);
      labels.push(
        <text
          key={`${row}-${col}`}
          x={`${x}%`}
          y={`${y}%`}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '8px',
            fill: 'var(--color-grid)',
            letterSpacing: '0.06em',
          }}
          textAnchor="middle"
        >
          {lat}°N
        </text>
      );
    }
  }
  return labels;
}

export default function WorldEnv({ onOpenRecruiter }) {
  const sectionRef   = useRef(null);
  const gridRef      = useRef(null);
  const contentRef   = useRef(null);
  const tagRef       = useRef(null);
  const headlineRef  = useRef(null);
  const subRef       = useRef(null);
  const ctaRef       = useRef(null);
  const statsRef     = useRef(null);
  const crossRef     = useRef(null);

  const { markVisited } = useWorld();

  // Mouse parallax for mathematical grid
  useEffect(() => {
    const section = sectionRef.current;
    const grid    = gridRef.current;
    if (!section || !grid) return;

    let tween;
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 16;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      tween?.kill();
      tween = gsap.to(grid, {
        x, y,
        duration: 1.6,
        ease: 'power2.out',
      });
    };

    section.addEventListener('mousemove', onMove);
    return () => {
      section.removeEventListener('mousemove', onMove);
      tween?.kill();
    };
  }, []);

  // Entrance GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      // Tag line
      tl.fromTo(tagRef.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }
      );

      // Headline lines
      const headlineLines = headlineRef.current?.querySelectorAll('.line-reveal-inner');
      if (headlineLines?.length) {
        tl.fromTo(headlineLines,
          { y: '108%' },
          { y: '0%', duration: 0.95, stagger: 0.08, ease: 'power4.out' },
          '-=0.2'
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
      )
      .fromTo(statsRef.current?.children ? Array.from(statsRef.current.children) : [],
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out' },
        '-=0.25'
      );

      // Crosshair reveal
      if (crossRef.current) {
        tl.fromTo(crossRef.current,
          { opacity: 0, scale: 0.6 },
          { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' },
          0.3
        );
      }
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
      className="world-section relative flex flex-col justify-center pt-20 pb-16 overflow-hidden"
      style={{ background: 'var(--color-obsidian)', minHeight: '100vh' }}
    >
      {/* Environmental grid — parallaxes on mouse */}
      <div
        ref={gridRef}
        className="absolute inset-0 pointer-events-none select-none"
        style={{ willChange: 'transform' }}
      >
        <div className="env-grid absolute inset-0" />
        <svg
          className="absolute inset-0 w-full h-full opacity-40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <GridCoords />
        </svg>
      </div>

      {/* Crosshair target — upper right tactical element */}
      <div
        ref={crossRef}
        className="absolute opacity-0 pointer-events-none select-none hidden md:block"
        style={{ top: '15%', right: '6%', opacity: 0 }}
      >
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
          <circle cx="36" cy="36" r="26" stroke="var(--color-grid)" strokeWidth="1" />
          <circle cx="36" cy="36" r="14" stroke="var(--color-grid)" strokeWidth="0.5" />
          <circle cx="36" cy="36" r="3.5" fill="var(--color-orange)" />
          <line x1="0"  y1="36" x2="22" y2="36" stroke="var(--color-grid)" strokeWidth="0.5" />
          <line x1="50" y1="36" x2="72" y2="36" stroke="var(--color-grid)" strokeWidth="0.5" />
          <line x1="36" y1="0"  x2="36" y2="22" stroke="var(--color-grid)" strokeWidth="0.5" />
          <line x1="36" y1="50" x2="36" y2="72" stroke="var(--color-grid)" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Main Hero Container */}
      <div ref={contentRef} className="world-container relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Narrative, Typography & Direct CTAs */}
          <div className="lg:col-span-7">

            {/* Availability Status Badge */}
            <div ref={tagRef} className="flex flex-wrap items-center gap-3 mb-6 opacity-0">
              <div className="border border-orange/40 bg-orange/10 px-3 py-1 text-[0.62rem] font-mono text-bone flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange animate-ping" />
                <span className="text-orange font-bold">STATUS:</span>
                <span>AVAILABLE FOR FULL-STACK &amp; DISTRIBUTED ROLES</span>
              </div>
              
              <div className="text-coord hidden sm:inline-block">
                // WORLD 01 [ONLINE]
              </div>
            </div>

            {/* Monogram */}
            <div
              className="mb-2"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.35em',
                color: 'var(--color-muted)',
              }}
            >
              SSG // SIVA SABARI GANESAN
            </div>

            {/* Headline — 3D Perspective Reveal */}
            <h1
              ref={headlineRef}
              className="mb-6 select-none"
              style={{ perspective: '1000px' }}
              aria-label="I Build Things That Move."
            >
              <span className="line-reveal block">
                <span
                  className="line-reveal-inner font-display font-bold text-bone text-[clamp(2.8rem,6.2vw,5.8rem)] leading-[0.94] tracking-[-0.03em] block"
                >
                  I BUILD
                </span>
              </span>
              <span className="line-reveal block">
                <span
                  className="line-reveal-inner font-display font-bold text-bone text-[clamp(2.8rem,6.2vw,5.8rem)] leading-[0.94] tracking-[-0.03em] block"
                >
                  THINGS
                </span>
              </span>
              <span className="line-reveal block">
                <span
                  className="line-reveal-inner font-display font-bold text-orange text-[clamp(2.8rem,6.2vw,5.8rem)] leading-[0.94] tracking-[-0.03em] block drop-shadow-[0_0_24px_rgba(255,90,31,0.2)]"
                >
                  THAT MOVE.
                </span>
              </span>
            </h1>

            {/* Sub-headline Narrative */}
            <p
              ref={subRef}
              className="mb-8 opacity-0 text-body text-bone/85 text-sm md:text-base max-w-xl leading-relaxed"
            >
              Full-stack software developer from Chennai. I architect low-latency WebSocket pipelines, high-concurrency event platforms (13,000+ users), and resilient systems that execute under real-world pressure.
            </p>

            {/* Primary Action Buttons */}
            <div ref={ctaRef} className="flex flex-wrap items-center gap-3.5 mb-10">
              <button
                onClick={() => scrollTo('projects')}
                className="btn-world opacity-0 text-xs py-2.5 px-5 flex items-center gap-2"
                data-cursor="active"
              >
                <span>[ EXPLORE WORLDS ]</span>
                <ArrowDown className="w-3.5 h-3.5 text-orange" />
              </button>

              <button
                onClick={() => scrollTo('skills')}
                className="btn-ghost opacity-0 text-xs py-2.5 px-4"
                data-cursor="true"
              >
                TOPOLOGY MAP
              </button>

              <button
                onClick={() => scrollTo('about')}
                className="btn-ghost opacity-0 text-xs py-2.5 px-4"
                data-cursor="true"
              >
                ABOUT OPERATOR
              </button>
            </div>

          </div>

          {/* Right Column: 3D Optical Lens Core with Holographic HUD */}
          <div className="hidden lg:block lg:col-span-5 relative">
            <div className="border border-grid bg-surface/40 p-2 relative backdrop-blur-sm group hover:border-orange/60 transition-colors">
              <Lens3DScene className="h-[430px]" />
            </div>
          </div>

        </div>

        {/* Rolling Statistics Row */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-8 border-t border-grid pt-2">
          {[
            { num: '10+',  label: 'SYSTEMS SHIPPED', sub: 'Production & Campus Deployments' },
            { num: '14+',  label: 'HACKATHONS', sub: 'National & Regional Competitions' },
            { num: '13k+', label: 'USERS SERVED', sub: 'Concurrent Load Verified' },
            { num: '01',   label: 'INDUSTRY INTERNSHIP', sub: 'FastAPI, React & Docker' },
          ].map((s, i) => (
            <div
              key={i}
              className="opacity-0 py-5"
              style={{
                borderRight: i < 3 ? '1px solid var(--color-grid)' : 'none',
                paddingRight: i < 3 ? '1.5rem' : 0,
                paddingLeft: i > 0 ? '1.5rem' : 0,
              }}
            >
              <div className="font-display font-bold text-bone text-2xl md:text-3xl tracking-tight">
                {s.num}
              </div>
              <div className="text-sys text-orange mt-1">{s.label}</div>
              <div className="text-[0.65rem] text-muted font-mono mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom Scroll Telemetry Cue */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60 pointer-events-none select-none"
      >
        <div className="text-[0.6rem] font-mono tracking-widest text-muted">SCROLL TO DISCOVER</div>
        <div className="w-px h-6 bg-orange/60 animate-bounce" />
      </div>
    </section>
  );
}
