// src/components/cinematic/CinematicTestimonials.jsx
// Section 09: TESTIMONIALS — Editorial quote showcase, one large quote at a time with controls.

import React, { useState } from 'react';
import { Quote, ArrowLeft, ArrowRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote: "Sabari's full-stack architecture and engineering leadership across campus platforms was extraordinary. Handling sub-100ms real-time transaction pipelines and high-concurrency event validation with zero downtime was a massive engineering triumph.",
    author: 'Platform & Operations Committee',
    role: 'REC Student Engineering Council',
  },
  {
    quote: "A remarkably agile full-stack engineer who understands both low-latency backend infrastructure and crisp interactive UI. His speed during the 36-hour hackathons is unmatched.",
    author: 'Hackathon Sprint Mentor',
    role: 'IIT Kanpur Finalist Jury Member',
  },
  {
    quote: "Instrumental in scaling our community developer initiatives to 500+ student builders, delivering real workshops and architecting platforms with discipline.",
    author: 'DEVS-REC Leadership',
    role: 'Developer Student Society',
  },
];

export default function CinematicTestimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const prevQuote = () => {
    setActiveIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextQuote = () => {
    setActiveIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[activeIdx];

  return (
    <section className="py-28 md:py-40 bg-[#090909] border-b border-[#292824] relative">
      <div className="world-container">
        
        {/* Eyebrow */}
        <div className="flex items-center gap-2 text-[0.65rem] font-mono tracking-widest text-[#FF5A1F] uppercase mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
          <span>09 // PEER &amp; COLLABORATOR VOICES</span>
        </div>

        {/* Large Editorial Quote */}
        <div className="max-w-4xl space-y-8 my-12">
          <Quote className="w-10 h-10 text-[#FF5A1F]" />
          
          <blockquote className="text-2xl sm:text-4xl md:text-5xl font-display font-medium text-[#F1EEE7] leading-[1.2] tracking-tight">
            "{current.quote}"
          </blockquote>

          <div className="pt-6 border-t border-[#292824] flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-display font-bold text-lg text-[#F1EEE7]">{current.author}</div>
              <div className="text-xs font-mono text-[#85827A] mt-0.5">{current.role}</div>
            </div>

            {/* Quote Switcher Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevQuote}
                className="p-3 border border-[#292824] bg-[#121212] hover:border-[#FF5A1F] text-[#F1EEE7] rounded transition-colors"
                title="Previous Quote"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextQuote}
                className="p-3 border border-[#292824] bg-[#121212] hover:border-[#FF5A1F] text-[#F1EEE7] rounded transition-colors"
                title="Next Quote"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
