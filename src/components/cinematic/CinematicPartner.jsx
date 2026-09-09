// src/components/cinematic/CinematicPartner.jsx
// Entrepreneurial & Partner Section (Filmbot's "We're your partner" section) — onefolk.in mention

import React from 'react';
import { ExternalLink, Globe, Sparkles } from 'lucide-react';

export default function CinematicPartner() {
  return (
    <section className="py-24 md:py-32 bg-obsidian border-b border-grid">
      <div className="world-container">
        
        <div className="border border-grid bg-surface/50 p-8 md:p-14 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-cyan text-xs font-mono tracking-widest uppercase">
                <Globe className="w-4 h-4 text-cyan" />
                <span>ENTREPRENEURIAL VENTURE // DIGITAL PLATFORMS</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-bone tracking-tight">
                I also run <span className="text-cyan underline decoration-cyan/30 underline-offset-8">onefolk.in</span>.
              </h2>
              <p className="text-muted text-base md:text-lg font-body leading-relaxed max-w-2xl">
                Helping small businesses, local creators, and growing ventures establish high-performance digital presences with custom-tailored web applications, seamless checkouts, and blazing-fast SEO.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="https://onefolk.in"
                target="_blank"
                rel="noreferrer"
                className="bg-cyan text-obsidian font-display font-bold text-xs py-3.5 px-6 rounded-md flex items-center gap-2 hover:bg-white transition-all shadow-[0_0_24px_rgba(0,229,255,0.3)]"
                data-cursor="active"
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
