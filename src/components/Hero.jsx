// src/components/Hero.jsx
import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-12 pb-16 md:pt-20 md:pb-24 border-b border-[#292C33]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Main 2-Column Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Typography First */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Top Index & Availability Pill */}
            <div className="flex items-center gap-4 mb-6">
              <span className="code-label text-[11px] text-[#6F737D]">
                001 — INTRO
              </span>
              <span className="text-[#292C33]">|</span>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E8E8EA]">
                <span className="w-2 h-2 rounded-full bg-[#55D68A] inline-block" />
                <span>AVAILABLE FOR WORK</span>
              </div>
            </div>

            {/* Editorial Confident Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-[#E8E8EA] leading-[1.15] tracking-tight mb-6 font-sans">
              I build software
              <br />
              <span className="text-[#A1A4AD]">that actually ships.</span>
            </h1>

            {/* Conversational Real Developer Copy */}
            <p className="text-base sm:text-lg text-[#A1A4AD] leading-relaxed mb-8 max-w-xl font-sans">
              I'm a developer focused on building useful web applications, products, and systems.
              Most of my time goes into frontend architecture, performant APIs, and figuring out
              how to make distributed systems work properly under load.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <button
                onClick={() => scrollTo('work')}
                className="btn-action flex items-center gap-2"
              >
                <span>View my work</span>
                <ArrowRight size={14} className="text-[#9B8AFB]" />
              </button>

              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost flex items-center gap-1.5"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

          </div>

          {/* Right Column: Compact, Subtle Terminal Panel */}
          <div className="lg:col-span-5 w-full">
            <div className="w-full rounded-lg border border-[#292C33] bg-[#14161A] font-mono text-xs overflow-hidden shadow-sm">
              
              {/* Terminal Title Bar */}
              <div className="bg-[#191B20] px-3.5 py-2 border-b border-[#292C33] flex items-center justify-between text-[#6F737D]">
                <div className="flex items-center gap-2 text-[#A1A4AD]">
                  <span>~/developer</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] select-none text-[#6F737D]">
                  <span>×</span>
                  <span>□</span>
                  <span>─</span>
                </div>
              </div>

              {/* Terminal Content */}
              <div className="p-4 sm:p-5 flex flex-col gap-3.5 text-[#A1A4AD] leading-relaxed">
                <div>
                  <div className="text-[#6F737D]">$ whoami</div>
                  <div className="text-[#E8E8EA] pl-2">siva-sabari</div>
                </div>

                <div>
                  <div className="text-[#6F737D]">$ stack</div>
                  <div className="text-[#E8E8EA] pl-2 flex flex-col gap-0.5">
                    <span>React</span>
                    <span>Next.js</span>
                    <span>Node.js</span>
                    <span>PostgreSQL</span>
                  </div>
                </div>

                <div>
                  <div className="text-[#6F737D]">$ status</div>
                  <div className="pl-2 flex items-center gap-2 text-[#55D68A]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#55D68A]" />
                    <span>available for hire</span>
                  </div>
                </div>

                <div className="flex items-center text-[#6F737D] pt-1">
                  <span>$</span>
                  <span className="w-2 h-4 bg-[#E8E8EA] ml-2 inline-block animate-blink" />
                </div>
              </div>

            </div>

            {/* Coordinate metadata under terminal */}
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#6F737D] px-1">
              <span>LOC: CHENNAI, IN</span>
              <span>DEV // 2026</span>
            </div>
          </div>

        </div>

        {/* Stats: Simple typography columns separated by subtle vertical lines */}
        <div className="pt-10 mt-6 border-t border-[#292C33] grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex flex-col">
            <span className="text-2xl sm:text-3xl font-bold font-mono text-[#E8E8EA]">10+</span>
            <span className="text-xs text-[#6F737D] font-mono uppercase tracking-wider mt-1">Projects Shipped</span>
          </div>

          <div className="flex flex-col md:border-l md:border-[#292C33] md:pl-6">
            <span className="text-2xl sm:text-3xl font-bold font-mono text-[#E8E8EA]">14+</span>
            <span className="text-xs text-[#6F737D] font-mono uppercase tracking-wider mt-1">Hackathons Competed</span>
          </div>

          <div className="flex flex-col md:border-l md:border-[#292C33] md:pl-6">
            <span className="text-2xl sm:text-3xl font-bold font-mono text-[#E8E8EA]">1+</span>
            <span className="text-xs text-[#6F737D] font-mono uppercase tracking-wider mt-1">Industry Internship</span>
          </div>

          <div className="flex flex-col md:border-l md:border-[#292C33] md:pl-6">
            <span className="text-2xl sm:text-3xl font-bold font-mono text-[#9B8AFB]">∞</span>
            <span className="text-xs text-[#6F737D] font-mono uppercase tracking-wider mt-1">Still Learning</span>
          </div>
        </div>

      </div>
    </section>
  );
}
