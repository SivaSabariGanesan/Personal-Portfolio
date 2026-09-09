// src/components/cinematic/CinematicFlagship.jsx
// Flagship Project Deep-Dive (Filmbot's "Bold Websites" section): "From idea to 41,000 visitors." — Titanium Fest

import React from 'react';
import { ExternalLink, Sparkles, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { Github } from '../BrandIcons';

export default function CinematicFlagship() {
  return (
    <section id="flagship" className="py-28 md:py-36 bg-[#0E0E10] border-b border-grid overflow-hidden">
      <div className="world-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-cyan text-xs font-mono tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FLAGSHIP CASE STUDY // WEBSITE LEAD</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-bone tracking-tight mb-6">
            From idea to 41,000 visitors.
          </h2>
          <div className="space-y-4 text-muted text-base md:text-lg font-body leading-relaxed">
            <p>
              As the Website Engineering Lead for Titanium Fest at Rajalakshmi Engineering College, I architected and shipped the complete digital platform handling the entire festival lifecycle — from student onboarding and event ticketing to multi-gate verification.
            </p>
            <p>
              Under extreme concurrent registration spikes, the system seamlessly processed over 13,000 registered users, 4,700 event entries, and 3,400 on-site QR pass scans with sub-second response times and zero downtime.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a
              href="https://titaniumfest.com"
              target="_blank"
              rel="noreferrer"
              className="bg-cyan text-obsidian font-display font-bold text-xs py-3 px-5 rounded-md flex items-center gap-2 hover:bg-white transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)]"
              data-cursor="active"
            >
              <span>Live Platform</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="border border-grid bg-surface/80 text-bone hover:border-cyan text-xs py-3 px-5 rounded-md font-mono transition-all flex items-center gap-2"
              data-cursor="true"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub Source</span>
            </a>
          </div>
        </div>

        {/* Big Layered Collage of Titanium Fest Dashboards at Angles & Z-Depths */}
        <div className="relative pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Primary Center Screen (Browser Chrome Frame) */}
            <div className="lg:col-span-8 border border-cyan/40 bg-surface shadow-2xl relative z-20">
              {/* Browser Header Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-obsidian border-b border-grid text-xs font-mono text-muted">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                  <span className="ml-2 text-[0.7rem] text-bone">titaniumfest.com/admin/gate-pass</span>
                </div>
                <span className="text-[0.65rem] text-emerald font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-ping" />
                  LIVE TRAFFIC: 4,700+ ENTRIES
                </span>
              </div>

              {/* Dashboard Content Mockup */}
              <div className="p-6 md:p-8 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: 'Registered Users', val: '13,000+' },
                    { label: 'Event Entries', val: '4,700+' },
                    { label: 'Payment Txs', val: '1,900+' },
                    { label: 'QR Scans', val: '3,400+' },
                  ].map((stat, sIdx) => (
                    <div key={sIdx} className="p-3 bg-obsidian border border-grid">
                      <div className="text-[0.65rem] font-mono text-muted">{stat.label}</div>
                      <div className="text-xl font-bold font-display text-bone mt-1">{stat.val}</div>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-obsidian border border-grid font-mono text-xs space-y-2">
                  <div className="flex justify-between text-muted text-[0.7rem] border-b border-grid/60 pb-1">
                    <span>SECURITY PIPELINE // JWT + PAYU INGRESS</span>
                    <span className="text-cyan">STATUS: VERIFIED</span>
                  </div>
                  <div className="text-bone truncate">
                    &gt; POST /api/v1/gate/verify [HASH: 0x8F9C... VALIDATED IN 38ms]
                  </div>
                </div>
              </div>
            </div>

            {/* Side Floating Badge (Turnstile & QR Engine) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="border border-grid bg-surface/90 p-5 shadow-xl">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>CRYPTO QR PASS ENGINE</span>
                </div>
                <p className="text-xs text-muted font-body leading-relaxed">
                  Engineered offline-capable cryptographic QR gate-pass verification to eliminate network choke points during on-site gate entry.
                </p>
              </div>

              <div className="border border-grid bg-surface/90 p-5 shadow-xl">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald mb-2">
                  <Zap className="w-4 h-4" />
                  <span>ZERO-DOWNTIME INFRASTRUCTURE</span>
                </div>
                <p className="text-xs text-muted font-body leading-relaxed">
                  PostgreSQL ACID transactions and connection pool caching maintained 100% platform availability throughout peak fest surges.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
