// src/components/cinematic/CinematicTestimonials.jsx
// Peer & Mentor Testimonials (Filmbot's Theater-Owner Quotes Style)

import React from 'react';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote: "Sabari's leadership on Titanium Fest was extraordinary. Handling 13,000 users and a crypto QR gate validation system with zero downtime in front of the entire college was a massive engineering triumph.",
    author: 'Titanium Fest Core Team',
    role: 'Event Operations & Student Council · REC',
  },
  {
    quote: "A remarkably agile full-stack engineer who understands both low-latency backend infrastructure and crisp interactive UI. His speed during the 36-hour hackathons is unmatched.",
    author: 'Hackathon Sprint Mentor',
    role: 'IIT Kanpur Finalist Jury Member',
  },
];

export default function CinematicTestimonials() {
  return (
    <section className="py-28 md:py-36 bg-[#0E0E10] border-b border-grid">
      <div className="world-container">
        
        {/* Eyebrow */}
        <div className="text-[0.65rem] font-mono tracking-widest text-cyan uppercase mb-2">
          PEER &amp; COLLABORATOR VOICES
        </div>
        <h2 className="text-3xl md:text-5xl font-display font-bold text-bone tracking-tight mb-16">
          What teams say about shipping together.
        </h2>

        {/* Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="border border-grid bg-surface/70 p-8 md:p-10 flex flex-col justify-between space-y-6 relative"
            >
              <Quote className="w-8 h-8 text-cyan/30 absolute top-6 right-6" />

              <p className="text-bone/90 text-base md:text-lg font-body leading-relaxed italic">
                "{t.quote}"
              </p>

              <div className="pt-4 border-t border-grid">
                <div className="font-display font-bold text-bone text-base">{t.author}</div>
                <div className="text-xs font-mono text-cyan mt-0.5">{t.role}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
