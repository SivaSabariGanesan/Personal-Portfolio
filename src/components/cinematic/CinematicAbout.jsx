// src/components/cinematic/CinematicAbout.jsx
// Section 10: ABOUT — Personal, quiet editorial section on engineering philosophy & current explorations.

import React from 'react';
import { Terminal, Code2, Compass, Cpu } from 'lucide-react';

export default function CinematicAbout() {
  return (
    <section id="about" className="py-28 md:py-40 bg-[#090909] border-b border-[#292824] relative">
      <div className="world-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-[0.65rem] font-mono tracking-widest text-[#FF5A1F] uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
            <span>10 // PERSPECTIVE &amp; PHILOSOPHY</span>
          </div>
          <h2 className="text-display-huge font-display font-bold text-[#F1EEE7] tracking-tight leading-[0.94]">
            Building with intent.
          </h2>
        </div>

        {/* 2-Column Editorial About Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Personal Statement */}
          <div className="lg:col-span-7 space-y-6 text-[#85827A] text-base sm:text-lg font-body leading-relaxed">
            <p className="text-[#F1EEE7] font-medium">
              I am a software engineer based in Chennai, India, currently pursuing Computer Science at Rajalakshmi Engineering College.
            </p>
            <p>
              I specialize in bridging the gap between high-throughput backend infrastructure and fluid, tactile digital interfaces. Rather than treating frontend and backend as separate worlds, I build systems end-to-end — from database schemas and Redis pub/sub queues to responsive typography and bespoke interaction physics.
            </p>
            <p>
              When a platform encounters thousands of concurrent users, every millisecond of database indexing, every WebSocket heartbeat, and every cache invalidation matters. I design software that holds up when it matters most.
            </p>
          </div>

          {/* Right Column: Engineering Principles */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono text-[#85827A] uppercase tracking-widest mb-2">
              CORE PRINCIPLES
            </div>

            {[
              {
                title: 'Resilience Under Concurrency',
                desc: 'Architecture designed for traffic surges — connection pooling, strict ACID transactions, and sub-42ms latency targets.',
              },
              {
                title: 'Interaction With Physics',
                desc: 'Interfaces that feel tactile and grounded — motion with weight and momentum rather than decorative clutter.',
              },
              {
                title: 'First-Principles Autonomy',
                desc: 'Bringing zero-token-cost BYOK models and offline-capable cryptography to real production bottlenecks.',
              },
            ].map((p, idx) => (
              <div key={idx} className="border border-[#292824] bg-[#121212] p-5 rounded">
                <div className="font-display font-bold text-sm text-[#F1EEE7] mb-1">
                  0{idx + 1} // {p.title}
                </div>
                <div className="text-xs text-[#85827A] font-body leading-relaxed">
                  {p.desc}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
