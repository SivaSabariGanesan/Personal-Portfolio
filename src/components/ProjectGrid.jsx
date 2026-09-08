// src/components/ProjectGrid.jsx
// Editorial project case studies — alternating layout, GSAP image reveal + parallax

import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger } from '../lib/scroll';
import { imageScaleReveal, lineReveal, fadeSlide, revealFade } from '../lib/animations';
import { featuredProjects, smallProjects } from '../data/projects';

// Project color swatches
const PROJECT_COLORS = {
  'titanium-fest': '#C4A882',
  'kiosk-app':     '#8EA8B4',
  'pms-devs':      '#9E9E8A',
};

function FeaturedProject({ project, index }) {
  const wrapRef     = useRef(null);
  const imgWrapRef  = useRef(null);
  const imgRef      = useRef(null);
  const textRef     = useRef(null);
  const lineRefs    = useRef([]);
  const isEven      = index % 2 === 0;
  const color       = PROJECT_COLORS[project.id] || '#C4A882';

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image clip+scale reveal
      if (imgWrapRef.current && imgRef.current) {
        imageScaleReveal(imgRef.current, imgWrapRef.current, {
          start: 'top 80%',
        });
      }

      // Text block fade-up
      if (textRef.current) {
        fadeSlide(textRef.current.children, wrapRef.current, {
          y: 22,
          stagger: 0.1,
          start: 'top 78%',
        });
      }
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <article
      ref={wrapRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-20 md:py-28"
      style={{ borderBottom: '1px solid var(--color-taupe)' }}
    >
      {/* Image — alternates side */}
      <div
        className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <div
          ref={imgWrapRef}
          className="overflow-hidden relative"
          style={{ aspectRatio: '16/10', background: color }}
        >
          {/* Placeholder visual — colored bg with project info */}
          <div
            ref={imgRef}
            className="absolute inset-0 flex flex-col justify-end p-8"
            style={{ background: color, transform: 'scale(1.08)' }}
          >
            {/* Stats overlay on the "image" */}
            <div className="grid grid-cols-2 gap-4">
              {project.stats?.slice(0, 4).map((s, i) => (
                <div key={i} className="bg-white bg-opacity-20 backdrop-blur-sm p-3">
                  <div
                    className="font-serif text-2xl text-white"
                    style={{ fontFamily: 'var(--font-serif)', fontWeight: 400 }}
                  >
                    {s.value}
                  </div>
                  <div
                    className="font-mono text-white text-opacity-80 uppercase tracking-wider"
                    style={{ fontFamily: 'var(--font-mono)', fontSize: '0.58rem', opacity: 0.8 }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image hover overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-500"
            style={{ background: 'rgba(23,23,23,0.08)' }}
          />
        </div>
      </div>

      {/* Text */}
      <div
        ref={textRef}
        className={`lg:col-span-5 flex flex-col gap-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
      >
        {/* Index */}
        <div className="flex items-center gap-3">
          <span className="label-index">{String(index + 1).padStart(2, '0')}</span>
          <div className="h-px flex-1" style={{ background: 'var(--color-taupe)', maxWidth: 32 }} />
          <span className="label-mono" style={{ color: 'var(--color-warm-gray)' }}>
            {project.subtitle}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontWeight: 400,
            fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
            lineHeight: 1.1,
            letterSpacing: '-0.015em',
            color: 'var(--color-ink)',
          }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p className="body-base" style={{ color: 'var(--color-warm-gray)' }}>
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="tech-tag">{tag}</span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-5 pt-2" style={{ borderTop: '1px solid var(--color-taupe)' }}>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="link-editorial flex items-center gap-1.5 text-sm font-sans"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'var(--color-ink)' }}
            >
              <span>Live site</span>
              <ArrowUpRight size={14} className="arrow-icon" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="link-editorial flex items-center gap-1.5 text-sm font-sans"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', color: 'var(--color-warm-gray)' }}
            >
              <span>Source</span>
              <ArrowUpRight size={14} className="arrow-icon" />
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
      style={{
        borderBottom: '1px solid var(--color-taupe)',
        opacity: 0,
      }}
    >
      <div className="flex items-start gap-4 flex-1">
        <span
          className="label-index mt-0.5 shrink-0"
          style={{ minWidth: '1.5rem' }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <div>
          <h4
            className="font-sans font-medium mb-1 group-hover:text-burgundy transition-colors duration-200"
            style={{
              fontFamily: 'var(--font-sans)',
              color: 'var(--color-ink)',
              fontSize: '0.9375rem',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--color-burgundy)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--color-ink)'}
          >
            {project.title}
          </h4>
          <p className="body-base text-sm" style={{ fontSize: '0.875rem' }}>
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
        style={{ color: 'var(--color-warm-gray)' }}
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
        { y: 20, stagger: 0.1, start: 'top 85%' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="pt-24 md:pt-32"
      style={{ borderTop: '1px solid var(--color-taupe)' }}
    >
      <div className="page-container">

        {/* Section header */}
        <div ref={headerRef}>
          <div className="section-rule mb-4">
            <span className="label-mono">Selected Work</span>
          </div>
          <h2
            className="h-section mb-0"
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'clamp(2rem, 4.5vw, 4rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: 'var(--color-ink)',
              maxWidth: '28ch',
            }}
          >
            Things I've built and shipped.
          </h2>
        </div>

        {/* Featured projects */}
        <div className="mt-4" style={{ borderTop: '1px solid var(--color-taupe)' }}>
          {featuredProjects.map((project, i) => (
            <FeaturedProject key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Other projects */}
        <div className="mt-20 md:mt-28">
          <div className="flex items-center justify-between mb-0 pb-4" style={{ borderBottom: '1px solid var(--color-taupe)' }}>
            <div className="section-rule">
              <span className="label-mono">Other Projects</span>
            </div>
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="link-editorial text-sm font-sans flex items-center gap-1"
              style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-warm-gray)', fontSize: '0.8rem' }}
            >
              <span>All repositories</span>
              <ArrowUpRight size={13} className="arrow-icon" />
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
