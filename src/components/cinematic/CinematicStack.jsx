// src/components/cinematic/CinematicStack.jsx
// Skills / Stack Strip: Eyebrow "What I work with" · Checklist columns · Tech logo icon row

import React from 'react';
import { Check } from 'lucide-react';

const STACK_CATEGORIES = [
  {
    category: 'LANGUAGES',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'Java', 'SQL', 'C++'],
  },
  {
    category: 'FRAMEWORKS & LIBS',
    skills: ['React.js', 'Next.js', 'Node.js / Express', 'Django', 'FastAPI', 'Three.js / GSAP'],
  },
  {
    category: 'DATA & INFRASTRUCTURE',
    skills: ['PostgreSQL (ACID)', 'MongoDB', 'Redis Pub/Sub', 'WebSockets', 'Docker', 'Firebase'],
  },
];

const TECH_LOGOS = [
  'React', 'Next.js', 'TypeScript', 'Python', 'FastAPI', 'Node.js',
  'PostgreSQL', 'Redis', 'Docker', 'Django', 'WebSockets', 'Tailwind'
];

export default function CinematicStack() {
  return (
    <section id="stack" className="py-24 md:py-32 bg-obsidian border-b border-grid">
      <div className="world-container">
        
        {/* Eyebrow & Title */}
        <div className="mb-14">
          <div className="text-[0.65rem] font-mono tracking-widest text-cyan uppercase mb-2">
            WHAT I WORK WITH
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-bone tracking-tight">
            An engineered stack built for speed, resilience, and scale.
          </h2>
        </div>

        {/* 3-Column Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {STACK_CATEGORIES.map((cat, idx) => (
            <div key={idx} className="border border-grid bg-surface/60 p-6 space-y-4">
              <div className="text-xs font-mono text-cyan tracking-wider font-bold border-b border-grid pb-3">
                // {cat.category}
              </div>
              <ul className="space-y-3">
                {cat.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center gap-2.5 text-sm font-body text-bone/90">
                    <Check className="w-4 h-4 text-cyan shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tech Logo Strip Underneath (Filmbot Integrations Style) */}
        <div className="border border-grid bg-surface/40 p-6">
          <div className="text-[0.65rem] font-mono text-muted mb-4 uppercase tracking-widest text-center">
            [ VERIFIED PRODUCTION STACK MODULES ]
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {TECH_LOGOS.map((logo, lIdx) => (
              <span
                key={lIdx}
                className="text-xs font-mono text-bone/80 px-3.5 py-1.5 border border-grid bg-obsidian/70 hover:border-cyan hover:text-cyan transition-colors"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
