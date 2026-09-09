// src/components/cinematic/CinematicInitiatives.jsx
// Hackathons & Leadership / Community (Filmbot's "Initiatives" grid)
// 3-Card Grid: IIT Kanpur BuzzOnEarth, DEVS-REC Operations Head, Technical Workshops

import React from 'react';
import { Award, Users, Compass, ArrowUpRight } from 'lucide-react';

const INITIATIVES = [
  {
    icon: Award,
    category: 'COMPETITIVE ENGINEERING',
    title: 'Top-6 Finalist · IIT Kanpur',
    event: "BuzzOnEarth Sustainability Hackathon",
    desc: 'Competed nationally against top engineering teams at IIT Kanpur, rapid-prototyping an end-to-end sustainable intelligence pipeline under rigorous 36-hour sprint constraints.',
  },
  {
    icon: Users,
    category: 'LEADERSHIP & OPERATIONS',
    title: 'Operations Head · DEVS-REC',
    event: 'Developer Student Society',
    desc: 'Leading core engineering operations, hackathon logistics, and speaker pipelines for over 500+ student developers across Rajalakshmi Engineering College.',
  },
  {
    icon: Compass,
    category: 'COMMUNITY & WORKSHOPS',
    title: '14+ Hackathons & Tech Mentorship',
    event: 'Active Builder & Speaker',
    desc: 'Organized and mentored multiple hands-on full-stack development bootcamps, guiding early-career students through React, Git, backend APIs, and systems thinking.',
  },
];

export default function CinematicInitiatives() {
  return (
    <section id="initiatives" className="py-28 md:py-36 bg-[#0E0E10] border-b border-grid">
      <div className="world-container">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="text-[0.65rem] font-mono tracking-widest text-cyan uppercase mb-2">
            BEYOND THE CODE // COMMUNITY &amp; LEADERSHIP
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-bone tracking-tight max-w-3xl">
            Advocate for builders, leadership, and high-stakes competitions.
          </h2>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIATIVES.map((item, idx) => {
            const Icon = item.icon;

            return (
              <div
                key={idx}
                className="border border-grid bg-surface/70 p-6 md:p-8 flex flex-col justify-between hover:border-cyan/50 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-grid pb-4 mb-6">
                    <Icon className="w-5 h-5 text-cyan" />
                    <span className="text-[0.65rem] font-mono text-muted uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-bone group-hover:text-cyan transition-colors mb-1">
                    {item.title}
                  </h3>
                  <div className="text-xs font-mono text-cyan mb-4">{item.event}</div>

                  <p className="text-muted text-sm font-body leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-grid/60 mt-6 flex items-center justify-between text-xs font-mono text-muted">
                  <span>VERIFIED IMPACT</span>
                  <ArrowUpRight className="w-4 h-4 text-cyan" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
