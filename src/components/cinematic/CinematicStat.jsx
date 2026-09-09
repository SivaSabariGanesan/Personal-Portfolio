// src/components/cinematic/CinematicStat.jsx
// Filmbot's "7M tickets sold" moment: Oversized stat callout pause section

import React from 'react';

export default function CinematicStat() {
  return (
    <section className="py-24 md:py-36 bg-[#0E0E10] border-y border-grid relative overflow-hidden">
      <div className="world-container">
        
        {/* Eyebrow */}
        <div className="text-[0.65rem] font-mono tracking-widest text-cyan uppercase mb-6 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-ping" />
          <span>PROVEN CONCURRENCY AT SCALE</span>
        </div>

        {/* Oversized Stat Callout Headline */}
        <div className="text-stat-huge font-display font-bold text-bone tracking-tight leading-[0.92] mb-8">
          13K+ users · 41K+ visitors · <span className="text-cyan underline decoration-cyan/30 underline-offset-8">zero downtime.</span>
        </div>

        {/* Caption */}
        <p className="text-muted text-base md:text-xl font-body max-w-2xl leading-relaxed">
          The scale behind the official Titanium Fest engineering platform at Rajalakshmi Engineering College. High-traffic registration spikes, real-time QR gate validation, and seamless payment processing under continuous load.
        </p>

      </div>
    </section>
  );
}
