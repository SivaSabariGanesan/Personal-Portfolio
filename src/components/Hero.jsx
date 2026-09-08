// src/components/Hero.jsx
// Peak Architectural Editorial Hero with Three.js 3D Lens Core & Holographic Floating Badges
// GSAP 3D entrance: label → headline lines → body → CTAs → 3D lens cluster → stats

import React, { useEffect, useRef } from 'react';
import { gsap } from '../lib/scroll';
import { ArrowUpRight, Sparkles, Terminal, Activity, Layers } from 'lucide-react';
import Lens3DScene from './Lens3DScene';
import Tilt3D from './Tilt3D';

export default function Hero() {
  const sectionRef   = useRef(null);
  const labelRef     = useRef(null);
  const line1Ref     = useRef(null);
  const line2Ref     = useRef(null);
  const line3Ref     = useRef(null);
  const bodyRef      = useRef(null);
  const ctaRef       = useRef(null);
  const lensClusterRef = useRef(null);
  const dividerRef   = useRef(null);
  const statsRef     = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });

      // Label
      tl.fromTo(labelRef.current,
        { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }
      );

      // 3D Perspective Line Reveal
      [line1Ref, line2Ref, line3Ref].forEach((ref, i) => {
        tl.fromTo(
          ref.current,
          { y: '110%', rotateX: 18, transformOrigin: 'top left' },
          { y: '0%', rotateX: 0, duration: 0.85, ease: 'power4.out' },
          i === 0 ? '-=0.2' : '-=0.65'
        );
      });

      // Body & CTAs
      tl.fromTo(bodyRef.current,
        { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 },
        '-=0.4'
      );
      tl.fromTo(ctaRef.current,
        { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 },
        '-=0.35'
      );

      // 3D Lens Cluster
      tl.fromTo(lensClusterRef.current,
        { scale: 0.88, opacity: 0, rotateY: -10 },
        { scale: 1, opacity: 1, rotateY: 0, duration: 1.1, ease: 'power3.out' },
        '-=0.6'
      );

      // Divider & Stats
      tl.fromTo(dividerRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.7, transformOrigin: 'left', ease: 'power2.inOut' },
        '-=0.3'
      );
      tl.fromTo(
        statsRef.current?.children ? Array.from(statsRef.current.children) : [],
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 },
        '-=0.45'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToWork = (e) => {
    e.preventDefault();
    const el = document.getElementById('work');
    const lenis = window.__lenis;
    if (lenis && el) lenis.scrollTo(el, { offset: -70, duration: 1.2 });
    else if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
      style={{ background: 'var(--color-bg)' }}
    >
      {/* Background Architectural Blueprint Lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[radial-gradient(#17212B_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 items-center">

          {/* ── Left: Main Editorial & Code Identity ── */}
          <div className="lg:col-span-7">

            {/* Role label + radar beacon */}
            <div ref={labelRef} className="flex flex-wrap items-center gap-3 mb-7" style={{ opacity: 0 }}>
              <div className="section-rule">
                <span className="label-mono">Full Stack Engineer</span>
              </div>
              <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-steel/10 border border-steel/20">
                <span className="w-2 h-2 rounded-full bg-steel radar-beacon inline-block" />
                <span className="label-mono font-medium" style={{ color: 'var(--color-steel)', fontSize: '0.68rem' }}>
                  Available for Roles
                </span>
              </div>
            </div>

            {/* Headline with 3D perspective clip reveal */}
            <h1
              className="mb-8 select-none"
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 400,
                fontSize: 'clamp(2.8rem, 6.2vw, 5.8rem)',
                lineHeight: 1.04,
                letterSpacing: '-0.025em',
                color: 'var(--color-graphite)',
                perspective: '1000px',
              }}
              aria-label="I build systems that scale, with code that lasts."
            >
              <span className="line-reveal block">
                <span ref={line1Ref} className="line-reveal-inner">I build systems</span>
              </span>
              <span className="line-reveal block">
                <span ref={line2Ref} className="line-reveal-inner">that scale, with</span>
              </span>
              <span className="line-reveal block">
                <span
                  ref={line3Ref}
                  className="line-reveal-inner bg-gradient-to-r from-steel to-graphite bg-clip-text text-transparent"
                >
                  code that lasts.
                </span>
              </span>
            </h1>

            {/* Body */}
            <p ref={bodyRef} className="body-lead mb-9 max-w-xl text-slate" style={{ opacity: 0 }}>
              Final-year CS engineer from Chennai specializing in high-concurrency web platforms,
              resilient backend architectures, and reactive interfaces that merge Swiss clarity with
              fluid 3D interaction.
            </p>

            {/* CTAs */}
            <div ref={ctaRef} className="flex flex-wrap items-center gap-4" style={{ opacity: 0 }}>
              <a
                href="#work"
                onClick={scrollToWork}
                className="btn-primary flex items-center gap-2 group shadow-sm hover:shadow-md transition-all duration-300"
                data-cursor="EXPLORE"
              >
                <span>Explore Showcase</span>
                <ArrowUpRight size={15} className="arrow-icon group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost flex items-center gap-2 bg-surface/50 hover:bg-surface border-cool-gray hover:border-steel transition-all duration-200"
                data-cursor="GITHUB"
              >
                <Terminal size={14} className="text-steel" />
                <span>GitHub Repositories</span>
                <ArrowUpRight size={13} className="arrow-icon opacity-60" />
              </a>
            </div>
          </div>

          {/* ── Right: 3D Lens Core & Holographic Floating Widgets ── */}
          <div
            ref={lensClusterRef}
            className="lg:col-span-5 relative flex items-center justify-center min-h-[420px] lg:min-h-[500px]"
            style={{ opacity: 0 }}
          >
            <Tilt3D
              className="w-full h-full relative flex items-center justify-center"
              maxTilt={12}
              scale={1.03}
              spotlightColor="rgba(49, 90, 114, 0.16)"
            >
              {/* Three.js 3D Optical Lens Core */}
              <div className="w-full h-[420px] lg:h-[480px] relative z-10 flex items-center justify-center">
                <Lens3DScene />
              </div>

              {/* Floating Holographic Badge 1: Top-Right (Scale & Impact) */}
              <div
                className="absolute -top-3 right-0 lg:-right-2 z-30 glass-card px-4 py-2.5 rounded-xl float-slow shadow-lg border border-cool-gray/80"
                style={{ transform: 'translateZ(35px)' }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-steel/15 flex items-center justify-center text-steel">
                    <Activity size={15} />
                  </div>
                  <div>
                    <div className="font-serif text-sm font-bold text-graphite leading-none">13,000+ Users</div>
                    <div className="font-mono text-[10px] text-slate uppercase tracking-wider mt-0.5">Scale Proven</div>
                  </div>
                </div>
              </div>

              {/* Floating Holographic Badge 2: Bottom-Left (Real-Time Architecture) */}
              <div
                className="absolute bottom-4 -left-2 lg:-left-4 z-30 glass-card px-4 py-2.5 rounded-xl float-delay-1 shadow-lg border border-cool-gray/80"
                style={{ transform: 'translateZ(45px)' }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-steel/15 flex items-center justify-center text-steel">
                    <Layers size={15} />
                  </div>
                  <div>
                    <div className="font-serif text-sm font-bold text-graphite leading-none">WebSockets · Redis</div>
                    <div className="font-mono text-[10px] text-slate uppercase tracking-wider mt-0.5">Real-Time Core</div>
                  </div>
                </div>
              </div>

              {/* Floating Holographic Badge 3: Center Bottom (Location / Status) */}
              <div
                className="absolute -bottom-4 right-6 z-30 glass-card px-3.5 py-2 rounded-lg float-delay-2 shadow-md border border-cool-gray/70"
                style={{ transform: 'translateZ(25px)' }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-steel" />
                  <span className="font-mono text-[11px] text-charcoal font-medium">
                    Chennai, IN · 2027
                  </span>
                </div>
              </div>
            </Tilt3D>
          </div>

        </div>

        {/* ── Stats Row with 3D Hover Elevation & Live Counting ── */}
        <div
          ref={dividerRef}
          className="mt-16 md:mt-20"
          style={{ borderTop: '1px solid var(--color-cool-gray)', opacity: 0 }}
        />
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 pt-8 gap-4">
          {[
            { num: '10+',  label: 'Production Systems', note: 'Shipped & live' },
            { num: '14+',  label: 'Hackathons Competed', note: 'National circuit' },
            { num: '13k+', label: 'Concurrent Users', note: 'Peak volume' },
            { num: '01',   label: 'Agency Internship', note: 'WeDigi Studio' },
          ].map((stat, i) => (
            <Tilt3D
              key={i}
              className="p-5 rounded-xl glass-card transition-all duration-300 hover:border-steel/50"
              maxTilt={6}
              scale={1.02}
            >
              <div className="flex flex-col gap-1">
                <span
                  className="font-serif text-3xl md:text-4xl text-graphite font-normal tracking-tight"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  {stat.num}
                </span>
                <span
                  className="label-mono font-medium text-graphite mt-1"
                  style={{ transform: 'translateZ(10px)' }}
                >
                  {stat.label}
                </span>
                <span
                  className="font-mono text-[11px] text-slate opacity-75"
                  style={{ transform: 'translateZ(5px)' }}
                >
                  {stat.note}
                </span>
              </div>
            </Tilt3D>
          ))}
        </div>

      </div>
    </section>
  );
}
