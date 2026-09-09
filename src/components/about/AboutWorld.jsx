// src/components/about/AboutWorld.jsx
// About Section: The Engineer behind the World.
// Technical philosophy, education, hackathons, and foundational story.

import React, { useEffect, useRef } from 'react';
import { ScrollTrigger } from '../../lib/scroll';
import { useWorld } from '../../lib/world';
import { Terminal, Code, Cpu, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function AboutWorld() {
  const sectionRef = useRef(null);
  const { markVisited } = useWorld();

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top center',
      onEnter: () => markVisited('about'),
    });
    return () => trigger.kill();
  }, [markVisited]);

  return (
    <section 
      ref={sectionRef} 
      id="about" 
      className="world-section py-28 relative border-t border-grid bg-obsidian"
    >
      <div className="world-container">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="world-number">SECTION 05</span>
            <span className="text-sys">/ OPERATOR PROFILE</span>
          </div>
          <h2 className="text-world-title text-bone max-w-3xl">
            Engineer obsessed with low-latency systems and intentional aesthetics.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="border border-grid bg-surface/50 p-6 md:p-8 space-y-5">
              <div className="text-sys text-orange">THE PHILOSOPHY</div>
              <h3 className="text-xl md:text-2xl font-bold font-display text-bone">
                "Code is cheap. Architecture and user experience are rare."
              </h3>
              <p className="text-body text-bone/90 leading-relaxed text-sm md:text-base">
                I am Siva Sabari Ganesan, a full-stack engineer and computer science student at Rajalakshmi Engineering College (REC), Chennai. I build software that bridges computational rigor with fluid, memorable user experiences.
              </p>
              <p className="text-body text-muted leading-relaxed text-sm">
                Whether handling high-concurrency event registration spikes for thousands of students or crafting interactive 3D simulations, my focus is always resilience, latency reduction, and clarity of design.
              </p>
            </div>

            {/* Quick Principles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-grid bg-surface/40 p-5">
                <div className="text-sys text-bone mb-1">RELIABILITY FIRST</div>
                <p className="text-xs text-muted leading-relaxed">
                  ACID database schemas, atomic state transitions, and zero-compromise error handling under stress.
                </p>
              </div>
              <div className="border border-grid bg-surface/40 p-5">
                <div className="text-sys text-orange mb-1">INTERACTIVE FLUIDITY</div>
                <p className="text-xs text-muted leading-relaxed">
                  Smooth 60/120fps motion design powered by GSAP, Lenis momentum scrolling, and custom shaders.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Key Details & Certs */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education & Bio Card */}
            <div className="border border-grid bg-surface/80 p-6 space-y-4">
              <div className="text-sys text-bone">ACADEMIC CREDENTIALS</div>
              <div>
                <div className="text-base font-bold font-display text-bone">
                  B.Tech in Computer Science &amp; Engineering
                </div>
                <div className="text-xs text-orange font-mono mt-0.5">
                  Rajalakshmi Engineering College, Chennai (2023 — 2027)
                </div>
                <p className="text-xs text-muted mt-2">
                  Specializing in Distributed Systems, Database Internals, and Full Stack Architecture.
                </p>
              </div>

              <div className="pt-4 border-t border-grid space-y-2">
                <div className="text-sys text-muted">PRIMARY LOCATION:</div>
                <div className="text-xs font-mono text-bone flex items-center justify-between">
                  <span>CHENNAI, INDIA</span>
                  <span className="text-orange">[UTC +5:30]</span>
                </div>
              </div>
            </div>

            {/* Hackathon Matrix */}
            <div className="border border-grid bg-surface/60 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sys text-orange">HACKATHONS &amp; SPRINTS</div>
                <span className="text-coord">14+ COMPETITIONS</span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Prolific competitive builder. Rapid prototyping, designing end-to-end architectures under 24/36-hour sprint constraints, and winning jury recognitions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
