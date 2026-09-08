// src/components/ExperienceTimeline.jsx
// Clean architectural timeline — graphite/slate/steel palette
// Surface-deep section background for visual contrast

import React, { useEffect, useRef } from 'react';
import { gsap } from '../lib/scroll';
import { fadeSlide } from '../lib/animations';

const EXPERIENCES = [
  {
    period: '2025 — 2026',
    role: 'Full Stack Developer Intern',
    company: 'WeDigi Studio',
    location: 'Chennai, India',
    type: 'Industry',
    description:
      'Delivered production client applications across the full stack. Worked directly in a professional agency environment with real deadlines and real clients.',
    highlights: [
      'Built responsive React.js interfaces from Figma specs with pixel precision.',
      'Engineered FastAPI REST endpoints with optimised PostgreSQL schema and indexing.',
      'Automated container builds and deployments using Coolify PaaS.',
    ],
    tags: ['React.js', 'FastAPI', 'PostgreSQL', 'Docker', 'Coolify'],
  },
  {
    period: '2024',
    role: 'Website Lead, Titanium Fest',
    company: 'Rajalakshmi Engineering College',
    location: 'Chennai, India',
    type: 'Leadership',
    description:
      'Architected and led the engineering team for the official college fest platform, handling one of the largest student event deployments in the region.',
    highlights: [
      'Platform served 13,000+ registered users and processed 1,900+ payments via PayU.',
      'Built QR gate-pass validation system processing 3,400+ scans at event entry.',
      'Designed system to handle concurrent spike traffic across registration windows.',
    ],
    tags: ['Next.js', 'PostgreSQL', 'PayU', 'QR Systems', 'JWT'],
  },
  {
    period: '2023 — 2027',
    role: 'B.E. Computer Science & Engineering',
    company: 'Rajalakshmi Engineering College',
    location: 'Chennai, India',
    type: 'Education',
    description:
      'Undergraduate engineering with a focus on distributed systems, web architecture, and applied software development.',
    highlights: [
      '1st Place — Saveetha Engineering College 24-Hour Hackathon.',
      'Competed in 14+ national collegiate hackathons across domains.',
      'Self-directed study in system design, API patterns, and DevOps practices.',
    ],
    tags: ['Computer Science', 'Distributed Systems', 'Web Architecture'],
  },
];

function TimelineEntry({ exp, index }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      fadeSlide(
        ref.current?.children ? Array.from(ref.current.children) : [],
        ref.current,
        { y: 16, stagger: 0.07, duration: 0.6, start: 'top 85%' }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-10"
      style={{ borderBottom: '1px solid var(--color-cool-gray)' }}
    >
      {/* Left: date + type */}
      <div className="md:col-span-3 flex flex-col gap-2">
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            color: 'var(--color-slate)',
            letterSpacing: '0.04em',
          }}
        >
          {exp.period}
        </div>
        <span
          className="label-mono inline-block"
          style={{
            background: 'var(--color-bg)',
            border: '1px solid var(--color-cool-gray)',
            padding: '0.2rem 0.55rem',
            color: 'var(--color-slate)',
            alignSelf: 'flex-start',
          }}
        >
          {exp.type}
        </span>
      </div>

      {/* Right: content */}
      <div className="md:col-span-9 flex flex-col gap-4">
        <div>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
              lineHeight: 1.18,
              letterSpacing: '-0.01em',
              color: 'var(--color-graphite)',
              marginBottom: '0.3rem',
            }}
          >
            {exp.role}
          </h3>
          <div className="flex items-center gap-2">
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem',
                fontWeight: 500,
                color: 'var(--color-charcoal)',
              }}
            >
              {exp.company}
            </span>
            <span style={{ color: 'var(--color-cool-gray)' }}>·</span>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.875rem',
                color: 'var(--color-slate)',
              }}
            >
              {exp.location}
            </span>
          </div>
        </div>

        <p className="body-base" style={{ maxWidth: '52ch' }}>{exp.description}</p>

        <ul className="flex flex-col gap-2">
          {exp.highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  background: 'var(--color-steel)',
                  flexShrink: 0,
                  marginTop: '0.5rem',
                }}
              />
              <span className="body-base" style={{ fontSize: '0.875rem' }}>{h}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mt-1">
          {exp.tags.map(tag => (
            <span key={tag} className="tech-tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ExperienceTimeline() {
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
      id="experience"
      ref={sectionRef}
      className="py-24 md:py-36"
      style={{
        borderTop: '1px solid var(--color-cool-gray)',
        background: 'var(--color-surface)',   /* subtle contrast from bg */
      }}
    >
      <div className="page-container">

        <div ref={headerRef} className="mb-0">
          <div className="section-rule mb-4">
            <span className="label-mono">Experience</span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'clamp(1.9rem, 4vw, 3.75rem)',
              lineHeight: 1.06,
              letterSpacing: '-0.02em',
              color: 'var(--color-graphite)',
            }}
          >
            Where I've worked<br />and what I've built.
          </h2>
        </div>

        <div className="mt-12" style={{ borderTop: '1px solid var(--color-cool-gray)' }}>
          {EXPERIENCES.map((exp, i) => (
            <TimelineEntry key={i} exp={exp} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
