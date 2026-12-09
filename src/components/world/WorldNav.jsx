// src/components/world/WorldNav.jsx
// Filmbot-Inspired Navigation Header: Continuous Live Ticker Marquee + Minimalist Action Header
// Includes live ticker updates, exploration progress tracker, and recruiter Quick View

import React, { useEffect, useRef, useState } from 'react';
import { useWorld } from '../../lib/world';
import { ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'world',    label: 'WORLD',    href: '#world' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'skills',   label: 'TOPOLOGY', href: '#skills' },
  { id: 'journey',  label: 'JOURNEY',  href: '#journey' },
  { id: 'about',    label: 'ABOUT',    href: '#about' },
  { id: 'contact',  label: 'CONTACT',  href: '#contact' },
];

export default function WorldNav({ onOpenRecruiter }) {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const { activeSection, visited } = useWorld();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.1 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-[9000] flex flex-col">
      {/* 01: Filmbot-Style Continuous Live Ticker Marquee */}
      <div className="w-full bg-surface border-b border-grid overflow-hidden py-1.5 px-4 select-none">
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee text-[0.62rem] font-mono text-muted">
          <span className="flex items-center gap-1.5 text-cyan font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-ping" />
            LATEST TELEMETRY // CHENNAI, IN
          </span>
          <span className="text-bone">
            Architecting high-concurrency event platforms &amp; real-time WebSocket systems
          </span>
          <span className="text-muted">•</span>
          <span className="text-emerald">
            3 Production Systems Shipped (Campus Kiosk · PMS Devs · Titanium Fest)
          </span>
          <span className="text-muted">•</span>
          <span className="text-bone">
            FastAPI, React.js, PostgreSQL, Docker &amp; Distributed Architecture
          </span>
          <span className="text-muted">•</span>
          <span className="text-cyan font-semibold">
            STATUS: AVAILABLE FOR FULL-STACK &amp; SYSTEMS ROLES
          </span>
        </div>
      </div>

      {/* 02: Primary Navigation Header */}
      <nav
        ref={navRef}
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'bg-obsidian/90 backdrop-blur-xl border-b border-grid py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="world-container flex items-center justify-between">
          
          {/* Left: Filmbot-Style Architectural Monogram */}
          <a
            id="ssg-logo"
            href="#world"
            onClick={(e) => scrollTo(e, '#world')}
            className="flex items-center gap-2 group"
            data-cursor="true"
          >
            <span className="font-display font-bold text-bone text-base tracking-widest group-hover:text-cyan transition-colors">
              SSG
            </span>
            <span className="text-coord text-muted hidden sm:inline-block">
              / SIVA SABARI GANESAN
            </span>
          </a>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map(item => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => scrollTo(e, item.href)}
                className={`nav-link ${activeSection === item.id ? 'active text-cyan' : ''}`}
                data-cursor="true"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right: Exploration Matrix & Quick View Action */}
          <div className="flex items-center gap-4">
            {/* Exploration progress dots */}
            <div className="hidden lg:flex items-center gap-1.5" title="Exploration Progress">
              {NAV_ITEMS.map(item => (
                <div
                  key={item.id}
                  className={`explore-dot ${visited.has(item.id) ? 'visited' : ''}`}
                  title={item.label}
                />
              ))}
            </div>

            {/* Filmbot-style Corner-Framed Quick View Button */}
            <button
              onClick={onOpenRecruiter}
              className="btn-world text-[0.62rem] py-1.5 px-3.5 flex items-center gap-1.5 font-mono"
              data-cursor="active"
            >
              <span>QUICK VIEW</span>
              <ArrowUpRight className="w-3 h-3 text-cyan" />
            </button>
          </div>

        </div>
      </nav>
    </div>
  );
}
