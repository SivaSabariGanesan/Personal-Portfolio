// src/components/cinematic/CinematicFlagship.jsx
// Section 04: FLAGSHIP CASE STUDY — Titanium Fest (13K+ users, <42ms Ingress, 0 Downtime)
// Narrative Structure: PROBLEM -> SYSTEM -> BUILD -> SCALE -> RESULT

import React, { useState } from 'react';
import { ExternalLink, ShieldCheck, Zap, Activity, QrCode, Database, CheckCircle2, ArrowRight } from 'lucide-react';
import { Github } from '../BrandIcons';

const CASE_STAGES = [
  {
    step: '01',
    title: 'THE PROBLEM',
    content: 'Rajalakshmi Engineering College required a centralized high-capacity digital engine for the state\'s largest tech festival. The platform faced simultaneous spikes from thousands of concurrent student signups, high-volume PayU payment checkouts, and intense morning gate ingress choke points.',
  },
  {
    step: '02',
    title: 'THE SYSTEM ARCHITECTURE',
    content: 'Architected a modular Next.js and PostgreSQL engine with Redis cache buffering and strict ACID transactional guarantees. Implemented an offline-capable cryptographic QR gate pass generator to decouple venue validation from public network latency.',
  },
  {
    step: '03',
    title: 'THE BUILD & SECURITY',
    content: 'Built real-time administrative dashboards with JWT authentication, role-based ingress gates, payment webhook state reconciliation, and cryptographic hash verification completing under 42ms per scanner transaction.',
  },
  {
    step: '04',
    title: 'SCALE & VERIFIED RESULTS',
    content: 'Successfully managed 13,000+ registered users, 4,700+ event registrations, 1,900+ payment transactions, and 3,400+ on-site QR gate passes scanned across multi-gate turnstiles with 100% platform availability.',
  },
];

export default function CinematicFlagship() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="flagship" className="py-28 md:py-40 bg-[#090909] border-b border-[#292824] relative overflow-hidden">
      <div className="world-container">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-[0.65rem] font-mono tracking-widest text-[#FF5A1F] uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
            <span>04 // FLAGSHIP CASE STUDY · WEBSITE ENGINEERING LEAD</span>
          </div>
          <h2 className="text-display-huge font-display font-bold text-[#F1EEE7] tracking-tight leading-[0.94]">
            Titanium Fest.
          </h2>
          <p className="text-xl sm:text-2xl font-display text-[#85827A] mt-3">
            From architecture to 41,000 visitors and 13,000 signups.
          </p>
        </div>

        {/* Storytelling Tabs (Problem -> System -> Build -> Scale) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {CASE_STAGES.map((st, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={st.step}
                onClick={() => setActiveStep(idx)}
                className={`text-left p-4 border rounded transition-all duration-200 ${
                  isActive 
                    ? 'bg-[#121212] border-[#FF5A1F] shadow-[0_0_20px_rgba(255,90,31,0.1)]' 
                    : 'bg-[#090909] border-[#292824] hover:border-[#85827A]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-1">
                  <span className={isActive ? 'text-[#FF5A1F] font-bold' : 'text-[#85827A]'}>
                    STAGE {st.step}
                  </span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />}
                </div>
                <div className={`font-mono text-xs font-semibold ${isActive ? 'text-[#F1EEE7]' : 'text-[#85827A]'}`}>
                  {st.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Case Study Interface Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          
          {/* Left Column: Active Stage Narrative */}
          <div className="lg:col-span-5 border border-[#292824] bg-[#121212] p-8 rounded-lg flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-mono text-[#FF5A1F] tracking-widest uppercase">
                // {CASE_STAGES[activeStep].title}
              </div>
              <p className="text-base sm:text-lg font-body text-[#F1EEE7] leading-relaxed">
                {CASE_STAGES[activeStep].content}
              </p>
            </div>

            <div className="pt-8 border-t border-[#292824] mt-8 flex items-center justify-between">
              <div className="text-xs font-mono text-[#85827A]">
                STACK: Next.js · PostgreSQL · PayU · QR Crypto · Redis
              </div>
              <button 
                onClick={() => setActiveStep((prev) => (prev + 1) % CASE_STAGES.length)}
                className="text-xs font-mono text-[#FF5A1F] hover:text-[#F1EEE7] flex items-center gap-1 transition-colors"
              >
                <span>NEXT STAGE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: Real Interface Mockup & Telemetry */}
          <div className="lg:col-span-7 border border-[#292824] bg-[#121212] rounded-lg overflow-hidden shadow-2xl flex flex-col">
            
            {/* Mockup Top Header */}
            <div className="flex items-center justify-between px-5 py-3 bg-[#181817] border-b border-[#292824] text-xs font-mono text-[#85827A]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#292824]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#292824]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A1F]" />
                <span className="text-[#F1EEE7] font-semibold ml-2">titaniumfest.com/admin/gate-pass</span>
              </div>
              <span className="text-[#FF5A1F] flex items-center gap-1.5 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-ping" />
                <span>4,700+ ENTRIES</span>
              </span>
            </div>

            {/* Dashboard Visual Telemetry Content */}
            <div className="p-6 sm:p-8 space-y-6 flex-1 bg-[#090909]">
              
              {/* 4 Core Production Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Registered Users', val: '13,000+' },
                  { label: 'Event Entries', val: '4,700+' },
                  { label: 'Payment Txs', val: '1,900+' },
                  { label: 'QR Scans', val: '3,400+' },
                ].map((stat, sIdx) => (
                  <div key={sIdx} className="p-3 bg-[#121212] border border-[#292824] rounded">
                    <div className="text-[0.62rem] font-mono text-[#85827A] uppercase">{stat.label}</div>
                    <div className="text-xl font-bold font-display text-[#F1EEE7] mt-1">{stat.val}</div>
                  </div>
                ))}
              </div>

              {/* Cryptographic QR Telemetry Console */}
              <div className="p-4 bg-[#121212] border border-[#292824] rounded font-mono text-xs space-y-2">
                <div className="flex justify-between text-[#85827A] text-[0.68rem] border-b border-[#292824] pb-1.5">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FF5A1F]" />
                    <span>GATE INGRESS VERIFICATION PIPELINE</span>
                  </span>
                  <span className="text-[#FF5A1F] font-semibold">LATENCY: &lt; 42ms</span>
                </div>
                <div className="text-[#F1EEE7] truncate">
                  &gt; VERIFY_QR: 0x9F4C2A [HASH SIGNATURE MATCHED · TICKET #REC-TF-4190]
                </div>
                <div className="text-[#85827A] text-[0.65rem]">
                  &gt; STATUS: 200 OK [ACID TRANSACTION COMMITTED TO POSTGRESQL]
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Case Actions */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://titaniumfest.com"
            target="_blank"
            rel="noreferrer"
            className="btn-signal"
          >
            <span>Visit Live Platform</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <a
            href="https://github.com/SivaSabariGanesan"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            <Github className="w-4 h-4 text-[#FF5A1F]" />
            <span>GitHub Source</span>
          </a>
        </div>

      </div>
    </section>
  );
}
