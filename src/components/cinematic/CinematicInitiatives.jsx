// src/components/cinematic/CinematicInitiatives.jsx
// Section 07: BEYOND THE CODE — Community leadership, national hackathon podiums, and developer initiatives.

import React from 'react';
import { Award, Users, Compass, ArrowUpRight } from 'lucide-react';

const INITIATIVES = [
  {
    icon: Award,
    category: 'COMPETITIVE SPRINT',
    title: 'Top-6 National Finalist · IIT Kanpur',
    event: 'BuzzOnEarth Sustainability Hackathon',
    desc: 'Rapid-prototyped an end-to-end intelligent data pipeline under intensive 36-hour sprint conditions, competing nationally against premier university engineering teams.',
    impact: 'National Finalist Honor',
  },
  {
    icon: Users,
    category: 'STUDENT LEADERSHIP',
    title: 'Operations Head · DEVS-REC',
    event: 'Developer Community of 500+ Engineers',
    desc: 'Orchestrating engineering hackathons, technical speaker pipelines, and open-source bootcamps for student builders across Rajalakshmi Engineering College.',
    impact: '500+ Student Reach',
  },
  {
    icon: Compass,
    category: 'BUILDER CULTURE',
    title: '14+ Hackathons & Tech Mentorship',
    event: 'Hands-on Builder & Speaker',
    desc: 'Organized and mentored multiple hands-on full-stack development workshops, guiding early-career developers through React, APIs, Git workflows, and systems thinking.',
    impact: '14+ Sprints Completed',
  },
];

export default function CinematicInitiatives() {
  return (
    <section id="initiatives" className="py-28 md:py-40 bg-[#090909] border-b border-[#292824] relative">
      <div className="world-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-2 text-[0.65rem] font-mono tracking-widest text-[#FF5A1F] uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
            <span>07 // BEYOND THE CODE</span>
          </div>
          <h2 className="text-display-huge font-display font-bold text-[#F1EEE7] tracking-tight leading-[0.94]">
            Community &amp; Leadership.
          </h2>
          <p className="text-[#85827A] text-base md:text-lg font-body mt-4">
            Building with others, leading developer communities, and competing in high-stakes environments.
          </p>
        </div>

        {/* 3-Card Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIATIVES.map((item, idx) => {
            const Icon = item.icon;

            return (
              <div
                key={idx}
                className="border border-[#292824] bg-[#121212] p-8 rounded-lg flex flex-col justify-between hover:border-[#FF5A1F] transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#292824] pb-4 mb-6">
                    <Icon className="w-5 h-5 text-[#FF5A1F]" />
                    <span className="text-[0.65rem] font-mono text-[#85827A] uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-[#F1EEE7] group-hover:text-[#FF5A1F] transition-colors mb-1">
                    {item.title}
                  </h3>
                  <div className="text-xs font-mono text-[#FF5A1F] mb-4">
                    {item.event}
                  </div>

                  <p className="text-[#85827A] text-sm font-body leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#292824] mt-8 flex items-center justify-between text-xs font-mono text-[#85827A]">
                  <span className="text-[#F1EEE7] font-semibold">{item.impact}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF5A1F]" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
