// src/components/cinematic/CinematicPartner.jsx
// Section 08: ANOTHER SIDE OF BUILDING — onefolk.in entrepreneurial chapter

import React from 'react';
import { ExternalLink, Globe, ArrowUpRight } from 'lucide-react';

export default function CinematicPartner() {
  return (
    <section className="py-28 md:py-36 bg-[#090909] border-b border-[#292824] relative">
      <div className="world-container">
        
        <div className="border border-[#292824] bg-[#121212] p-8 sm:p-14 rounded-lg relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-[#FF5A1F] text-xs font-mono tracking-widest uppercase">
                <Globe className="w-4 h-4 text-[#FF5A1F]" />
                <span>08 // ANOTHER SIDE OF BUILDING</span>
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F1EEE7] tracking-tight">
                onefolk.in
              </h2>

              <p className="text-xl sm:text-2xl font-display text-[#85827A]">
                Building digital experiences for real businesses.
              </p>
              
              <p className="text-[#85827A] text-sm sm:text-base font-body leading-relaxed max-w-2xl pt-2">
                Co-founded a digital studio empowering local creators, brands, and startups with high-performance web applications, modern interactive design, seamless payment integrations, and search-optimized digital architecture.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="https://onefolk.in"
                target="_blank"
                rel="noreferrer"
                className="btn-signal"
              >
                <span>Visit onefolk.in</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
