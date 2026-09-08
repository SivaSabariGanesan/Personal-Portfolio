// src/components/ProjectGrid.jsx
// Peak 3D Interactive Project Showcase with Tilt3D perspective, floating metric layers,
// dynamic browser chrome, and Lenis scroll parallax

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Terminal, Cpu, Database, Server, Radio } from 'lucide-react';
import { Github } from './BrandIcons';
import { gsap } from '../lib/scroll';
import { fadeSlide } from '../lib/animations';
import { featuredProjects, smallProjects } from '../data/projects';
import Tilt3D from './Tilt3D';

// Project visual themes and architectural mock headers
const PROJECT_METADATA = {
  'titanium-fest': {
    domain: 'titaniumfest.com',
    status: '200 OK',
    ping: '22ms',
    accent: '#315A72',
    icon: <Radio size={16} />,
    gradient: 'from-[#17212B] via-[#243447] to-[#315A72]',
  },
  'kiosk-app': {
    domain: 'kiosk.campus.internal',
    status: 'WS CONNECTED',
    ping: '8ms',
    accent: '#264653',
    icon: <Server size={16} />,
    gradient: 'from-[#17212B] via-[#1E3A4B] to-[#2B546B]',
  },
  'pms-devs': {
    domain: 'pms.devs.portal',
    status: 'RBAC ACTIVE',
    ping: '14ms',
    accent: '#3E4A56',
    icon: <Cpu size={16} />,
    gradient: 'from-[#17212B] via-[#2A3744] to-[#3D4F61]',
  },
};

function FeaturedProject({ project, index }) {
  const wrapRef = useRef(null);
  const textRef = useRef(null);
  const isEven  = index % 2 === 0;
  const meta    = PROJECT_METADATA[project.id] || PROJECT_METADATA['titanium-fest'];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (textRef.current) {
        fadeSlide(Array.from(textRef.current.children), wrapRef.current, {
          y: 22, stagger: 0.08, start: 'top 82%',
        });
      }
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <article
      ref={wrapRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center py-16 md:py-24"
      style={{ borderBottom: '1px solid var(--color-cool-gray)' }}
    >
      {/* ── 3D Interactive Project Visual Window ── */}
      <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
        <Tilt3D
          className="rounded-2xl overflow-hidden glass-card-deep border border-cool-gray shadow-xl group"
          maxTilt={9}
          scale={1.02}
          spotlightColor="rgba(49, 90, 114, 0.22)"
        >
          {/* Top Browser / System Chrome */}
          <div
            className="flex items-center justify-between px-5 py-3 border-b border-cool-gray/70 bg-surface/80 select-none"
            style={{ transform: 'translateZ(20px)' }}
          >
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E06C75]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5C07B]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#98C379]" />
              <span className="ml-3 font-mono text-[11px] text-slate font-medium">
                {meta.domain}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-steel radar-beacon inline-block" />
              <span className="font-mono text-[10px] text-steel font-semibold tracking-wider">
                {meta.status} · {meta.ping}
              </span>
            </div>
          </div>

          {/* Visual Showcase Stage */}
          <div
            className={`relative p-8 md:p-10 min-h-[340px] md:min-h-[400px] flex flex-col justify-between bg-gradient-to-br ${meta.gradient} overflow-hidden`}
          >
            {/* Ambient Graphic Lattice Grid */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:28px_28px]" />

            {/* Glowing Backdrop Blob */}
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-steel/30 blur-3xl pointer-events-none" />

            {/* Header info floating at Z: 30px */}
            <div className="relative z-10" style={{ transform: 'translateZ(30px)' }}>
              <div className="flex items-center gap-2 text-white/70 font-mono text-xs uppercase tracking-widest mb-1.5">
                {meta.icon}
                <span>{project.subtitle}</span>
              </div>
              <h4 className="font-serif text-2xl md:text-3xl font-medium text-white tracking-tight">
                {project.title}
              </h4>
            </div>

            {/* 3D Floating Stats Glass Panel floating at Z: 45px */}
            <div
              className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 p-3.5 rounded-xl bg-graphite/60 backdrop-blur-md border border-white/15"
              style={{ transform: 'translateZ(45px)' }}
            >
              {project.stats?.slice(0, 4).map((s, i) => (
                <div key={i} className="text-center px-2 py-1 border-r last:border-r-0 border-white/10">
                  <div className="font-serif text-lg md:text-xl font-medium text-white leading-none">
                    {s.value}
                  </div>
                  <div className="font-mono text-[9px] text-white/70 uppercase tracking-wider mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Bar inside Visual */}
            <div
              className="relative z-10 flex items-center justify-between mt-6 pt-4 border-t border-white/10"
              style={{ transform: 'translateZ(25px)' }}
            >
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 text-white/90 border border-white/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 px-3 py-1 rounded-md bg-white text-graphite font-mono text-xs font-semibold hover:bg-slate-100 transition-colors shadow"
                  >
                    <span>Launch</span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </Tilt3D>
      </div>

      {/* ── Project Editorial Description ── */}
      <div
        ref={textRef}
        className={`lg:col-span-5 flex flex-col gap-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
      >
        {/* Index line */}
        <div className="flex items-center gap-3">
          <span className="label-index font-mono font-bold text-steel" style={{ minWidth: '1.6rem' }}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <div style={{ width: 32, height: 1.5, background: 'var(--color-steel)', flexShrink: 0 }} />
          <span className="label-mono font-semibold" style={{ color: 'var(--color-slate)' }}>
            {project.subtitle}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 400,
            fontSize: 'clamp(1.75rem, 3.2vw, 2.6rem)',
            lineHeight: 1.08,
            letterSpacing: '-0.015em',
            color: 'var(--color-graphite)',
          }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="body-base leading-relaxed text-charcoal">{project.description}</p>

        {/* Tags with 3D hover lift */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="tech-tag hover:border-steel hover:text-steel hover:-translate-y-0.5 transition-all duration-200"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div
          className="flex items-center gap-6 pt-4 mt-2"
          style={{ borderTop: '1px solid var(--color-cool-gray)' }}
        >
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="btn-primary py-2 px-4 text-xs flex items-center gap-1.5 group"
              data-cursor="VISIT"
            >
              <span>Live Deployment</span>
              <ArrowUpRight size={13} className="arrow-icon group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="link-editorial flex items-center gap-1.5 font-medium text-sm text-graphite hover:text-steel transition-colors"
              data-cursor="SOURCE"
            >
              <Github size={14} />
              <span>Source Repository</span>
              <ArrowUpRight size={13} className="arrow-icon" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function SmallProjectCard({ project, index }) {
  return (
    <Tilt3D
      className="p-6 rounded-xl glass-card transition-all duration-300 hover:border-steel hover:shadow-lg flex flex-col justify-between"
      maxTilt={8}
      scale={1.02}
      spotlightColor="rgba(49, 90, 114, 0.12)"
    >
      <div style={{ transform: 'translateZ(15px)' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="w-9 h-9 rounded-lg bg-surface flex items-center justify-center text-lg border border-cool-gray/80">
            {project.icon}
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="w-7 h-7 rounded-md flex items-center justify-center text-slate hover:text-steel hover:bg-surface transition-colors"
            aria-label="View Github"
          >
            <ArrowUpRight size={16} />
          </a>
        </div>

        <h4 className="font-serif text-lg text-graphite font-medium mb-2">
          {project.title}
        </h4>
        <p className="font-sans text-xs text-slate leading-relaxed mb-4">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-1 mt-auto pt-3 border-t border-cool-gray/50" style={{ transform: 'translateZ(10px)' }}>
        {project.tags.map((t) => (
          <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface text-slate">
            {t}
          </span>
        ))}
      </div>
    </Tilt3D>
  );
}

export default function ProjectGrid() {
  const sectionRef = useRef(null);
  const headerRef  = useRef(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const ctx = gsap.context(() => {
      fadeSlide(
        headerRef.current?.children ? Array.from(headerRef.current.children) : [],
        sectionRef.current,
        { y: 20, stagger: 0.08, start: 'top 85%' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="pt-24 md:pt-36 relative"
      style={{ borderTop: '1px solid var(--color-cool-gray)' }}
    >
      <div className="page-container">

        {/* Section Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="section-rule mb-4">
              <span className="label-mono">Selected Works · 3D Showcase</span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 400,
                fontSize: 'clamp(2rem, 4.5vw, 4rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: 'var(--color-graphite)',
              }}
            >
              Things I've engineered and deployed.
            </h2>
          </div>

          <p className="body-base max-w-sm text-slate">
            Real production architectures handling tens of thousands of requests,
            WebSocket streams, and payments under load.
          </p>
        </div>

        {/* Featured 3D Showcase List */}
        <div className="mt-4" style={{ borderTop: '1px solid var(--color-cool-gray)' }}>
          {featuredProjects.map((project, i) => (
            <FeaturedProject key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Secondary 3D Micro-Projects Grid */}
        <div className="mt-24 md:mt-32">
          <div
            className="flex items-center justify-between mb-8 pb-4"
            style={{ borderBottom: '1px solid var(--color-cool-gray)' }}
          >
            <div>
              <span className="label-mono uppercase tracking-widest text-slate">Utility Applications & Prototypes</span>
              <h3 className="font-serif text-2xl text-graphite mt-1">Other Repositories</h3>
            </div>

            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="link-editorial flex items-center gap-1.5 font-sans text-xs text-steel font-semibold"
            >
              <span>Explore All on GitHub</span>
              <ArrowUpRight size={13} className="arrow-icon" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {smallProjects.map((project, i) => (
              <SmallProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
