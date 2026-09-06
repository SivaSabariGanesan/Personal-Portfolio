// src/components/Hero.jsx
import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import TerminalWindow from './TerminalWindow';

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-6 pb-12 md:pt-10 md:pb-16 relative">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column: Headline, Bio, CTAs & Metrics */}
          <div className="lg:col-span-6 flex flex-col items-start">
            {/* Developer Tag */}
            <div className="text-gold-light/90 text-xs sm:text-sm font-mono mb-4 tracking-wide">
              &lt; hello, world! /&gt;
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-white leading-tight mb-4 tracking-tight">
              Hi, I'm <span className="text-gold">Siva Sabari.</span>
              <br />
              <span>I build for the web.</span>
            </h1>

            {/* Subtext */}
            <p className="text-gray text-sm sm:text-base leading-relaxed mb-6 max-w-lg font-sans">
              A final-year Computer Science student passionate about building modern web applications, solving real-world problems and turning ideas into impactful products.
            </p>

            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald/30 bg-emerald-dim text-emerald text-xs font-mono mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald inline-block animate-pulse" />
              <span>Open to opportunities</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <button
                onClick={() => scrollToSection('projects')}
                className="btn-gold"
              >
                <span>View my work</span>
                <ArrowRight size={15} />
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="btn-dark"
              >
                <MessageSquare size={14} className="text-gold" />
                <span>Contact me</span>
              </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4 pt-4 border-t border-border/80 w-full max-w-lg font-mono">
              <div>
                <div className="text-lg sm:text-xl font-bold text-white">10+</div>
                <div className="text-[11px] text-muted">Projects</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-white">14+</div>
                <div className="text-[11px] text-muted">Hackathons</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-white">1+</div>
                <div className="text-[11px] text-muted">Internship</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-gold">∞</div>
                <div className="text-[11px] text-muted">Learning</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Terminal Window */}
          <div className="lg:col-span-6 w-full flex justify-center lg:justify-end">
            <TerminalWindow />
          </div>

        </div>
      </div>
    </section>
  );
}
