// src/components/ProjectGrid.jsx
// Architectural editorial project case studies
// Alternating 7/5 layout, GSAP clip+scale reveal, steel blue accents

import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../lib/scroll';
import { imageScaleReveal, fadeSlide, revealFade } from '../lib/animations';
import { featuredProjects, smallProjects } from '../data/projects';

// Project visual tones — muted, architectural
const PROJECT_TONES = {
  'titanium-fest': { bg: '#3A5068', label: '#A8C0D0' },
  'kiosk-app':     { bg: '#2E4A5C', label: '#96B5C8' },
  'pms-devs':      { bg: '#253D50', label: '#88AABC' },
};

function FeaturedProject({ project, index }) {
  const wrapRef    = useRef(null);
  const imgWrapRef = useRef(null);
  const imgRef     = useRef(null);
  const textRef    = useRef(null);
  const isEven     = index % 2 === 0;
  const tone       = PROJECT_TONES[project.id] || { bg: '#315A72', label: '#A8C0D0' };

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imgWrapRef.current && imgRef.current) {
        imageScaleReveal(imgRef.current, imgWrapRef.current, { start: 'top 80%' });
      }
      if (textRef.current) {
        fadeSlide(Array.from(textRef.current.children), wrapRef.current, {
          y: 20, stagger: 0.09, start: 'top 78%',
        });
      }
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <article
      ref={wrapRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center py-20 md:py-28"
      style={{ borderBottom: '1px solid var(--color-cool-gray)' }}
    >
      {/* ── Project visual ── */}
      <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
        <div
          ref={imgWrapRef}
          className="overflow-hidden relative"
          style={{ aspectRatio: '16/10', background: tone.bg }}
        >
          <div
            ref={imgRef}
            className="absolute inset-0 flex flex-col justify-end p-8"
            style={{ background: tone.bg, transform: 'scale(1.08)' }}
          >
            {/* Architectural stat grid */}
            <div
              className="mb-5 pb-5"
              style={{ borderBottom: `1px solid rgba(255,255,255,0.12)` }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.6rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: tone.label,
                  opacity: 0.7,
                  marginBottom: '0.4rem',
                }}
              >
                {project.id.replace(/-/g, ' ')} · {project.subtitle}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.5rem',
                  fontWeight: 400,
                  color: '#FFFFFF',
                  opacity: 0.9,
                  lineHeight: 1.15,
                  letterSpacing: '-0.01em',
                }}
              >
                {project.title}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {project.stats?.slice(0, 4).map((s, i) => (
                <div
                  key={i}
                  className="py-3 px-3"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    borderLeft: `2px solid rgba(255,255,255,0.15)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.3rem',
                      color: '#FFFFFF',
                      fontWeight: 400,
                      lineHeight: 1,
                    }}
                  >
                    {s.value}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.58rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: tone.label,
                      opacity: 0.75,
                      marginTop: '0.3rem',
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Project text ── */}
      <div
        ref={textRef}
        className={`lg:col-span-5 flex flex-col gap-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
      >
        {/* Index line */}
        <div className="flex items-center gap-3">
          <span
            className="label-index"
            style={{ color: 'var(--color-cool-gray)', minWidth: '1.5rem' }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <div style={{ width: 28, height: 1, background: 'var(--color-steel)', flexShrink: 0 }} />
          <span className="label-mono" style={{ color: 'var(--color-slate)' }}>
            {project.subtitle}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 400,
            fontSize: 'clamp(1.5rem, 2.8vw, 2.4rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.015em',
            color: 'var(--color-graphite)',
          }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="body-base">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map(tag => (
            <span key={tag} className="tech-tag">{tag}</span>
          ))}
        </div>

        {/* Links */}
        <div
          className="flex items-center gap-5 pt-4"
          style={{ borderTop: '1px solid var(--color-cool-gray)' }}
        >
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="link-editorial flex items-center gap-1.5"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.875rem',
                color: 'var(--color-graphite)',
                fontWeight: 500,
              }}
            >
              <span>Live site</span>
              <ArrowUpRight size={13} className="arrow-icon" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="link-editorial flex items-center gap-1.5"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.875rem',
                color: 'var(--color-slate)',
              }}
            >
              <span>Source</span>
              <ArrowUpRight size={13} className="arrow-icon" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function SmallProject({ project, index }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealFade([ref.current], ref.current, { start: 'top 90%' });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="py-6 flex items-start justify-between gap-8 group"
      style={{ borderBottom: '1px solid var(--color-cool-gray)', opacity: 0 }}
    >
      <div className="flex items-start gap-4 flex-1">
        <span
          className="label-index shrink-0 mt-0.5"
          style={{ minWidth: '1.5rem', color: 'var(--color-cool-gray)' }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <div>
          <h4
            className="font-sans font-medium mb-1"
            style={{
              fontFamily: 'var(--font-sans)',
              color: 'var(--color-graphite)',
              fontSize: '0.9375rem',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--color-steel)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--color-graphite)'}
          >
            {project.title}
          </h4>
          <p className="body-base" style={{ fontSize: '0.875rem' }}>
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {project.tags.slice(0, 3).map(tag => (
              <span key={tag} className="tech-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ color: 'var(--color-slate)' }}
      >
        <ArrowUpRight size={16} className="arrow-icon" />
      </a>
    </div>
  );
}

export default function ProjectGrid() {
  const sectionRef = useRef(null);
  const headerRef  = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      fadeSlide(
        headerRef.current?.children ? Array.from(headerRef.current.children) : [],
        sectionRef.current,
        { y: 18, stagger: 0.09, start: 'top 85%' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="pt-24 md:pt-32"
      style={{ borderTop: '1px solid var(--color-cool-gray)' }}
    >
      <div className="page-container">

        <div ref={headerRef}>
          <div className="section-rule mb-4">
            <span className="label-mono">Selected Work</span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'clamp(1.9rem, 4vw, 3.75rem)',
              lineHeight: 1.06,
              letterSpacing: '-0.02em',
              color: 'var(--color-graphite)',
              maxWidth: '26ch',
            }}
          >
            Things I've built and shipped.
          </h2>
        </div>

        {/* Featured */}
        <div className="mt-6" style={{ borderTop: '1px solid var(--color-cool-gray)' }}>
          {featuredProjects.map((project, i) => (
            <FeaturedProject key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Small projects */}
        <div className="mt-20 md:mt-28">
          <div
            className="flex items-center justify-between mb-0 pb-4"
            style={{ borderBottom: '1px solid var(--color-cool-gray)' }}
          >
            <div className="section-rule">
              <span className="label-mono">Other Projects</span>
            </div>
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="link-editorial flex items-center gap-1"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8rem',
                color: 'var(--color-slate)',
              }}
            >
              <span>All repositories</span>
              <ArrowUpRight size={12} className="arrow-icon" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
            {smallProjects.map((project, i) => (
              <SmallProject key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
