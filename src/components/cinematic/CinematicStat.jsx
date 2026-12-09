// src/components/cinematic/CinematicStat.jsx
// Section 02: IMPACT / STATEMENT — Enormous typography statement, generous whitespace, choreographed GSAP reveal.

import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/scroll';

export default function CinematicStat() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const metaRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const meta = metaRef.current;
    if (!section || !headline || !meta) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'bottom 85%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.from(headline.children, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      }).from(
        meta,
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
        },
        '-=0.4'
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="impact" 
      ref={sectionRef}
      className="py-32 md:py-48 bg-[#090909] border-y border-[#292824] relative overflow-hidden flex flex-col justify-center"
    >
      <div className="world-container relative z-10">
        
        {/* Eyebrow */}
        <div className="flex items-center gap-2 text-[0.65rem] font-mono tracking-widest text-[#FF5A1F] uppercase mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
          <span>02 // VERIFIED PRODUCTION SCALE</span>
        </div>

        {/* Enormous Editorial Statement */}
        <div ref={headlineRef} className="space-y-2">
          <div className="text-stat-huge font-display font-bold text-[#F1EEE7] tracking-tight leading-[0.9]">
            41,000+
          </div>
          <div className="text-stat-huge font-display font-bold text-[#85827A] tracking-tight leading-[0.9]">
            VISITORS.
          </div>
          <div className="text-2xl sm:text-4xl md:text-5xl font-display font-bold text-[#F1EEE7] pt-4 tracking-tight">
            One production system · <span className="text-[#FF5A1F]">zero downtime.</span>
          </div>
        </div>

        {/* Minimal Supporting Editorial Copy */}
        <div ref={metaRef} className="pt-12 max-w-2xl">
          <p className="text-[#85827A] text-base md:text-lg font-body leading-relaxed">
            Production engineering across high-concurrency systems at Rajalakshmi Engineering College. Spanning real-time WebSocket transaction streams for Campus Kiosk, RBAC project workflow engines for PMS Devs, and campus event platforms handling 13,000+ registrations.
          </p>
        </div>

      </div>
    </section>
  );
}
