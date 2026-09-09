// src/components/cinematic/CinematicNav.jsx
// "Sabari" Navigation: Wordmark left · Work / About / Stack / Contact · pill CTA "Let's talk."

import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function CinematicNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const lenis = window.__lenis;
    if (lenis && el) lenis.scrollTo(el, { offset: -60, duration: 1.1 });
    else el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[9000]">
      {/* Top Ticker Bar */}
      <div className="w-full bg-[#0E0E10] border-b border-grid/60 py-1.5 px-4 overflow-hidden select-none">
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee text-[0.62rem] font-mono text-muted">
          <span className="flex items-center gap-1.5 text-cyan font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-ping" />
            SABARI // CHENNAI, IN
          </span>
          <span className="text-bone">
            Full-stack engineer building production-scale systems
          </span>
          <span className="text-muted">•</span>
          <span className="text-emerald">
            13K+ users · 41K+ visitors · zero downtime
          </span>
          <span className="text-muted">•</span>
          <span className="text-bone">
            Website Lead at Titanium Fest · Operations Head at DEVS-REC
          </span>
          <span className="text-muted">•</span>
          <span className="text-cyan font-bold">
            AVAILABLE FOR HIGH-IMPACT ROLES
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0B0C]/90 backdrop-blur-xl border-b border-grid/80 py-3'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="world-container flex items-center justify-between">
          
          {/* Left: "Sabari" Wordmark */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}
            className="flex items-center gap-2 group"
            data-cursor="true"
          >
            <span className="font-display font-bold text-bone text-xl tracking-tight group-hover:text-cyan transition-colors">
              Sabari
            </span>
            <span className="text-[0.65rem] font-mono text-muted uppercase tracking-widest hidden sm:inline-block">
              / ENGINEER
            </span>
          </a>

          {/* Center Links */}
          <div className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider text-muted">
            <a
              href="#work"
              onClick={(e) => { e.preventDefault(); scrollTo('work'); }}
              className="hover:text-bone transition-colors"
              data-cursor="true"
            >
              WORK
            </a>
            <a
              href="#flagship"
              onClick={(e) => { e.preventDefault(); scrollTo('flagship'); }}
              className="hover:text-bone transition-colors"
              data-cursor="true"
            >
              TITANIUM FEST
            </a>
            <a
              href="#stack"
              onClick={(e) => { e.preventDefault(); scrollTo('stack'); }}
              className="hover:text-bone transition-colors"
              data-cursor="true"
            >
              STACK
            </a>
            <a
              href="#initiatives"
              onClick={(e) => { e.preventDefault(); scrollTo('initiatives'); }}
              className="hover:text-bone transition-colors"
              data-cursor="true"
            >
              LEADERSHIP
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
              className="hover:text-bone transition-colors"
              data-cursor="true"
            >
              CONTACT
            </a>
          </div>

          {/* Right: Pill CTA "Let's talk." */}
          <div className="flex items-center gap-3">
            <a
              href="mailto:asivasabariganesan@gmail.com"
              className="bg-bone text-obsidian font-display font-semibold text-xs py-2 px-4 rounded-full flex items-center gap-1.5 hover:bg-cyan hover:text-obsidian transition-all shadow-[0_0_16px_rgba(245,242,237,0.15)] hover:shadow-[0_0_20px_rgba(0,229,255,0.4)]"
              data-cursor="active"
            >
              <span>Let's talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </nav>
    </header>
  );
}
