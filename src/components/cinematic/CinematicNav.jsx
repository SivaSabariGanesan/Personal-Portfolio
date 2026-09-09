// src/components/cinematic/CinematicNav.jsx
// Minimal Persistent Navigation with Global Scroll Story Progress (01 ── 09) and Quick Access

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';

const SECTIONS = [
  { id: 'hero', label: '01 / IDENTITY' },
  { id: 'impact', label: '02 / IMPACT' },
  { id: 'capability', label: '03 / CAPABILITY' },
  { id: 'flagship', label: '04 / FLAGSHIP' },
  { id: 'work', label: '05 / PROJECTS' },
  { id: 'journey', label: '06 / JOURNEY' },
  { id: 'initiatives', label: '07 / BEYOND' },
  { id: 'about', label: '08 / ABOUT' },
  { id: 'contact', label: '09 / CONTACT' },
];

export default function CinematicNav({ onOpenQuickAccess }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);

      // Calculate total page scroll percentage
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);

      // Determine active section index
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            setActiveSectionIdx(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const lenis = window.__lenis;
    if (lenis && el) lenis.scrollTo(el, { offset: -70, duration: 1.1 });
    else el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[9000] select-none transition-all duration-300">
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'bg-[#090909]/90 backdrop-blur-md border-b border-[#292824] py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="world-container flex items-center justify-between">
          
          {/* Left: SSG Wordmark */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); scrollTo('hero'); }}
            className="flex items-center gap-3 group"
          >
            <span className="font-display font-bold text-[#F1EEE7] text-lg tracking-tight group-hover:text-[#FF5A1F] transition-colors">
              SSG
            </span>
            <span className="text-[0.62rem] font-mono text-[#85827A] uppercase tracking-widest hidden sm:inline-block border-l border-[#292824] pl-3">
              SIVA SABARI GANESAN
            </span>
          </a>

          {/* Center: Global Story Progress Indicator (01 ── 09) */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-mono">
            <div className="flex items-center gap-3 text-[#85827A]">
              <span className="text-[#FF5A1F] font-bold">
                0{activeSectionIdx + 1}
              </span>
              <div className="w-24 h-[2px] bg-[#292824] relative overflow-hidden rounded-full">
                <div 
                  className="absolute top-0 bottom-0 left-0 bg-[#FF5A1F] transition-all duration-150"
                  style={{ width: `${scrollProgress}%` }}
                />
              </div>
              <span>09</span>
            </div>

            {/* Quick Links */}
            <div className="flex items-center gap-5 text-[0.7rem] text-[#85827A] border-l border-[#292824] pl-5">
              <a
                href="#work"
                onClick={(e) => { e.preventDefault(); scrollTo('work'); }}
                className="hover:text-[#F1EEE7] transition-colors"
              >
                WORK
              </a>
              <a
                href="#capability"
                onClick={(e) => { e.preventDefault(); scrollTo('capability'); }}
                className="hover:text-[#F1EEE7] transition-colors"
              >
                CAPABILITY
              </a>
              <a
                href="#flagship"
                onClick={(e) => { e.preventDefault(); scrollTo('flagship'); }}
                className="hover:text-[#F1EEE7] transition-colors"
              >
                FLAGSHIP
              </a>
              <a
                href="#journey"
                onClick={(e) => { e.preventDefault(); scrollTo('journey'); }}
                className="hover:text-[#F1EEE7] transition-colors"
              >
                JOURNEY
              </a>
              <a
                href="#about"
                onClick={(e) => { e.preventDefault(); scrollTo('about'); }}
                className="hover:text-[#F1EEE7] transition-colors"
              >
                ABOUT
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
                className="hover:text-[#F1EEE7] transition-colors"
              >
                CONTACT
              </a>
            </div>
          </div>

          {/* Right: Quick Access & Let's Talk CTA */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenQuickAccess}
              className="border border-[#292824] bg-[#121212] hover:border-[#FF5A1F] text-[#F1EEE7] text-xs font-mono py-2 px-3.5 rounded flex items-center gap-2 transition-colors"
              title="Open Quick Access Panel"
            >
              <Menu className="w-3.5 h-3.5 text-[#FF5A1F]" />
              <span className="hidden sm:inline-block">QUICK ACCESS</span>
            </button>

            <a
              href="mailto:asivasabariganesan@gmail.com"
              className="bg-[#FF5A1F] text-[#090909] font-display font-bold text-xs py-2 px-4 rounded flex items-center gap-1.5 hover:bg-[#F1EEE7] transition-all shadow-[0_0_16px_rgba(255,90,31,0.25)]"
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
