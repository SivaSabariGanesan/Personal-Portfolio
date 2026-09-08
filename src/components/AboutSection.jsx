// src/components/AboutSection.jsx
// Peak 3D Interactive About Section with dynamic skill matrix, 3D tilt cards,
// live animated counters, and developer DNA tiles

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Code, Database, Globe, Layers, Cpu, Award, Coffee, Zap, Sparkles } from 'lucide-react';
import { gsap } from '../lib/scroll';
import { fadeSlide } from '../lib/animations';
import { skillCategories, funFacts } from '../data/skills';
import Tilt3D from './Tilt3D';

export default function AboutSection() {
  const sectionRef   = useRef(null);
  const headerRef    = useRef(null);
  const bioRef       = useRef(null);
  const countersRef  = useRef(null);
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header fade & slide
      fadeSlide(
        headerRef.current?.children ? Array.from(headerRef.current.children) : [],
        sectionRef.current,
        { y: 20, stagger: 0.08, start: 'top 85%' }
      );

      // Bio fade & slide
      fadeSlide(
        bioRef.current?.children ? Array.from(bioRef.current.children) : [],
        bioRef.current,
        { y: 18, stagger: 0.07, start: 'top 82%' }
      );

      // Live number counters on scroll
      if (countersRef.current) {
        gsap.fromTo(
          countersRef.current.querySelectorAll('.counter-val'),
          { textContent: '0' },
          {
            duration: 1.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: countersRef.current,
              start: 'top 85%',
            },
            snap: { textContent: 1 },
            stagger: 0.15,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-36 relative overflow-hidden"
      style={{
        borderTop: '1px solid var(--color-cool-gray)',
        background: 'var(--color-bg)',
      }}
    >
      <div className="page-container relative z-10">

        {/* Section Header */}
        <div ref={headerRef} className="mb-16 md:mb-20">
          <div className="section-rule mb-4">
            <span className="label-mono">About · Technical Philosophy</span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'clamp(2rem, 4.5vw, 4rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: 'var(--color-graphite)',
              maxWidth: '26ch',
            }}
          >
            Engineering that earns trust, one system at a time.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* ── Left Column: Biography & 3D Philosophy Card ── */}
          <div ref={bioRef} className="lg:col-span-6 flex flex-col gap-6">
            <p className="body-lead text-graphite font-normal" style={{ maxWidth: '54ch' }}>
              I am a final-year Computer Science student at Rajalakshmi Engineering College, Chennai.
              My work centers around designing robust backend architectures, distributed transaction
              pipelines, and responsive web systems that perform under high concurrency.
            </p>

            <p className="body-base text-slate leading-relaxed" style={{ maxWidth: '52ch' }}>
              From architecting the registration engine for a 13,000+ attendee university symposium
              with real-time QR gate verification to implementing WebSocket + Redis payment pipelines,
              I treat every engineering choice as a balance of scalability, security, and developer clarity.
            </p>

            {/* 3D Interactive Philosophy Card */}
            <Tilt3D
              className="mt-2 p-6 md:p-8 rounded-2xl glass-card border border-cool-gray shadow-md relative overflow-hidden group"
              maxTilt={7}
              scale={1.02}
              spotlightColor="rgba(49, 90, 114, 0.16)"
            >
              <div
                className="absolute top-0 left-0 bottom-0 w-1.5 bg-steel"
                style={{ transform: 'translateZ(10px)' }}
              />
              <div style={{ transform: 'translateZ(20px)' }}>
                <span className="font-mono text-[10px] text-steel uppercase tracking-widest block mb-2 font-semibold">
                  Core Engineering Axiom
                </span>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 400,
                    fontSize: '1.2rem',
                    lineHeight: 1.45,
                    color: 'var(--color-graphite)',
                    fontStyle: 'italic',
                  }}
                >
                  "I prefer boring, resilient solutions to interesting problems over interesting,
                  fragile solutions to boring problems."
                </p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate font-mono">
                  <span>Architecture First</span>
                  <span>Production Ready</span>
                </div>
              </div>
            </Tilt3D>

            {/* Developer DNA Micro-Tiles */}
            <div className="mt-4">
              <span className="label-mono uppercase tracking-widest text-slate block mb-3">
                Developer DNA & Metrics
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { icon: '🏆', text: '14+ Hackathons', desc: 'National circuit' },
                  { icon: '☕', text: 'Coffee > All', desc: 'Fuel for code' },
                  { icon: '⚡', text: 'Build > Scroll', desc: 'Always shipping' },
                  { icon: '🌙', text: 'Night Coder', desc: 'Peak focus hours' },
                  { icon: '🧠', text: 'System Design', desc: 'Distributed focus' },
                  { icon: '📍', text: 'Chennai, India', desc: 'Global mindset' },
                ].map((item, i) => (
                  <Tilt3D
                    key={i}
                    className="p-3 rounded-lg glass-card border border-cool-gray/70 flex flex-col gap-1 hover:border-steel transition-colors"
                    maxTilt={5}
                    scale={1.02}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="text-base">{item.icon}</span>
                      <span className="font-mono text-xs font-semibold text-graphite">{item.text}</span>
                    </div>
                    <span className="font-mono text-[10px] text-slate opacity-80">{item.desc}</span>
                  </Tilt3D>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mt-2">
              <a href="mailto:asivasabariganesan@gmail.com" className="btn-primary" data-cursor="CONNECT">
                Start a Conversation
              </a>
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost flex items-center gap-1.5"
                data-cursor="GITHUB"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight size={14} className="arrow-icon" />
              </a>
            </div>
          </div>

          {/* ── Right Column: Interactive 3D Skill Matrix & Live Counters ── */}
          <div className="lg:col-span-6 flex flex-col gap-8">

            {/* Live Numbers Showcase */}
            <div ref={countersRef}>
              <div className="section-rule mb-4">
                <span className="label-mono">Impact by the Numbers</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { target: '13000', display: '13,000+', label: 'Registered Users', sub: 'Fest Platform' },
                  { target: '4700',  display: '4,700+',  label: 'Event Registrations', sub: 'Verified Entry' },
                  { target: '3400',  display: '3,400+',  label: 'QR Gate Scans', sub: 'Sub-second Auth' },
                  { target: '1900',  display: '1,900+',  label: 'Transactions', sub: 'Zero Payment Loss' },
                ].map((stat, i) => (
                  <Tilt3D
                    key={i}
                    className="p-5 rounded-xl glass-card-deep border border-cool-gray flex flex-col gap-1 hover:border-steel/60 transition-all"
                    maxTilt={6}
                    scale={1.02}
                  >
                    <div
                      className="font-serif text-2xl md:text-3xl text-graphite font-semibold"
                      style={{ transform: 'translateZ(15px)' }}
                    >
                      {stat.display}
                    </div>
                    <div
                      className="font-mono text-xs font-medium text-graphite mt-0.5"
                      style={{ transform: 'translateZ(10px)' }}
                    >
                      {stat.label}
                    </div>
                    <div
                      className="font-mono text-[10px] text-steel font-semibold tracking-wider uppercase"
                      style={{ transform: 'translateZ(5px)' }}
                    >
                      {stat.sub}
                    </div>
                  </Tilt3D>
                ))}
              </div>
            </div>

            {/* Interactive 3D Skill Matrix */}
            <div className="p-6 md:p-8 rounded-2xl glass-card border border-cool-gray shadow-sm">
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-cool-gray">
                <div>
                  <span className="label-mono uppercase tracking-widest text-slate">Capabilities</span>
                  <h4 className="font-serif text-xl text-graphite mt-0.5">Technology Stack</h4>
                </div>
                <Cpu size={20} className="text-steel" />
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {skillCategories.map((cat, idx) => (
                  <button
                    key={cat.label}
                    onClick={() => setActiveCategory(idx)}
                    className={`px-3 py-1 rounded-full text-xs font-mono transition-all duration-200 flex items-center gap-1.5 ${
                      activeCategory === idx
                        ? 'bg-steel text-white shadow-sm'
                        : 'bg-surface text-slate hover:text-graphite hover:bg-cool-gray/50'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>

              {/* Active Category Skills with 3D Hover Lift */}
              <div className="flex flex-wrap gap-2">
                {skillCategories[activeCategory].skills.map((skill) => (
                  <div
                    key={skill}
                    className="px-3.5 py-1.5 rounded-lg bg-surface/80 border border-cool-gray hover:border-steel hover:bg-steel/10 text-graphite hover:text-steel font-mono text-xs font-medium transition-all duration-200 transform hover:-translate-y-1 hover:shadow-sm cursor-default select-none"
                  >
                    {skill}
                  </div>
                ))}
              </div>

              {/* All Core Technologies List */}
              <div className="mt-8 pt-5 border-t border-cool-gray/70">
                <span className="font-mono text-[11px] text-slate uppercase tracking-wider block mb-2.5">
                  Daily Workflow & Tooling
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'React 19', 'Next.js 14', 'TypeScript', 'Node.js', 'Python',
                    'Django', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker',
                    'WebSockets', 'REST APIs', 'Git', 'Tailwind CSS', 'Linux',
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-steel/10 text-steel border border-steel/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
