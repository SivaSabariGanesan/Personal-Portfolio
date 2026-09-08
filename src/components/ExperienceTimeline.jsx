// src/components/ExperienceTimeline.jsx
// Peak 3D Experience Timeline with dynamic laser track, pulsing milestone beacons,
// and Tilt3D dossier cards

import React, { useEffect, useRef } from 'react';
import { Briefcase, GraduationCap, Award, MapPin, Calendar, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger } from '../lib/scroll';
import { fadeSlide } from '../lib/animations';
import Tilt3D from './Tilt3D';

const EXPERIENCES = [
  {
    period: '2025 — 2026',
    role: 'Full Stack Developer Intern',
    company: 'WeDigi Studio',
    location: 'Chennai, India',
    type: 'Industry Practice',
    badgeColor: 'bg-steel text-white',
    icon: <Briefcase size={16} />,
    description:
      'Engineered and delivered production client applications across the full stack in a fast-paced agency setting, turning Figma design architectures into reactive, high-performance systems.',
    highlights: [
      'Built reactive React.js interfaces with pixel-accurate layout systems and fluid interactions.',
      'Designed and benchmarked FastAPI REST endpoints with optimized PostgreSQL indexing.',
      'Automated CI/CD container builds and zero-downtime deployment pipelines using Coolify PaaS.',
    ],
    tags: ['React.js', 'FastAPI', 'PostgreSQL', 'Docker', 'Coolify', 'REST APIs'],
  },
  {
    period: '2024',
    role: 'Website Engineering Lead',
    company: 'Titanium Fest · REC',
    location: 'Chennai, India',
    type: 'Engineering Leadership',
    badgeColor: 'bg-graphite text-white',
    icon: <Award size={16} />,
    description:
      'Architected and directed the engineering infrastructure for the flagship collegiate tech fest, scaling to support heavy concurrent traffic spikes during registration and entry windows.',
    highlights: [
      'Platform served 13,000+ registered users and processed 1,900+ real-time payments via PayU.',
      'Designed ultra-low latency QR gate-pass verification engine handling 3,400+ physical venue scans.',
      'Implemented distributed state with JWT session management and relational schema caching.',
    ],
    tags: ['Next.js', 'PostgreSQL', 'PayU Gateway', 'QR Verification', 'High Concurrency'],
  },
  {
    period: '2023 — 2027',
    role: 'B.E. Computer Science & Engineering',
    company: 'Rajalakshmi Engineering College',
    location: 'Chennai, India',
    type: 'Academic Foundation',
    badgeColor: 'bg-surface text-graphite border border-cool-gray',
    icon: <GraduationCap size={16} />,
    description:
      'Undergraduate engineering curriculum emphasizing distributed systems, database internals, data structures, and production web application paradigms.',
    highlights: [
      '1st Place Winner — Saveetha Engineering College 24-Hour Hackathon.',
      'Finalist in 14+ national collegiate hackathons across fintech, IoT, and developer tooling.',
      'Active mentor for junior developers in open-source development and Git workflows.',
    ],
    tags: ['Distributed Systems', 'Data Structures', 'Web Architecture', 'Database Engines'],
  },
];

function TimelineCard({ exp, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      fadeSlide([cardRef.current], cardRef.current, {
        y: 24, duration: 0.65, start: 'top 85%',
      });
    }, cardRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={cardRef} className="relative pl-8 md:pl-12 pb-16 last:pb-4 group">

      {/* Pulsing Milestone Node on the Track */}
      <div className="absolute -left-[11px] top-1.5 w-6 h-6 rounded-full bg-bg border-2 border-steel flex items-center justify-center shadow-md z-20 group-hover:scale-125 transition-transform duration-300">
        <span className="w-2 h-2 rounded-full bg-steel radar-beacon" />
      </div>

      {/* 3D Dossier Card */}
      <Tilt3D
        className="p-6 md:p-8 rounded-2xl glass-card border border-cool-gray shadow-md transition-all duration-300 hover:border-steel hover:shadow-xl"
        maxTilt={7}
        scale={1.015}
        spotlightColor="rgba(49, 90, 114, 0.15)"
      >
        <div style={{ transform: 'translateZ(15px)' }}>

          {/* Header row: Role, Period, Type */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-steel/15 text-steel flex items-center justify-center">
                {exp.icon}
              </div>
              <div>
                <h3 className="font-serif text-xl md:text-2xl text-graphite font-medium">
                  {exp.role}
                </h3>
                <div className="flex items-center gap-2 text-xs font-sans text-slate mt-0.5">
                  <span className="font-semibold text-graphite">{exp.company}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <MapPin size={11} className="text-steel" />
                    {exp.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider font-semibold ${exp.badgeColor}`}>
                {exp.type}
              </span>
              <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-surface text-slate border border-cool-gray flex items-center gap-1">
                <Calendar size={11} />
                {exp.period}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="body-base text-charcoal leading-relaxed my-4">
            {exp.description}
          </p>

          {/* Key Achievements */}
          <div className="space-y-2 mb-5">
            {exp.highlights.map((h, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs text-charcoal">
                <CheckCircle2 size={14} className="text-steel shrink-0 mt-0.5" />
                <span className="leading-relaxed">{h}</span>
              </div>
            ))}
          </div>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-cool-gray/70">
            {exp.tags.map((tag) => (
              <span key={tag} className="tech-tag hover:border-steel hover:text-steel transition-colors">
                {tag}
              </span>
            ))}
          </div>

        </div>
      </Tilt3D>
    </div>
  );
}

export default function ExperienceTimeline() {
  const sectionRef = useRef(null);
  const headerRef  = useRef(null);
  const laserRef   = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      fadeSlide(
        headerRef.current?.children ? Array.from(headerRef.current.children) : [],
        sectionRef.current,
        { y: 20, stagger: 0.08, start: 'top 85%' }
      );

      // Dynamic Laser Line that fills with Lenis scroll
      if (laserRef.current) {
        gsap.fromTo(
          laserRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'bottom 85%',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 md:py-36 relative overflow-hidden"
      style={{
        borderTop: '1px solid var(--color-cool-gray)',
        background: 'var(--color-surface)',
      }}
    >
      <div className="page-container relative z-10">

        {/* Section Header */}
        <div ref={headerRef} className="max-w-2xl mb-16 md:mb-20">
          <div className="section-rule mb-4">
            <span className="label-mono">Career & Engineering Milestones</span>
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
            Where I've delivered systems and led builds.
          </h2>
        </div>

        {/* Timeline Container with 3D Laser Track */}
        <div className="relative ml-2 md:ml-6 max-w-4xl">

          {/* Background Track Line */}
          <div className="absolute top-3 bottom-8 left-0 w-[2px] bg-cool-gray" />

          {/* Dynamic Glowing Laser Track (Scrubbed with Lenis) */}
          <div
            ref={laserRef}
            className="absolute top-3 bottom-8 left-0 w-[2px] bg-gradient-to-b from-steel via-steel to-graphite laser-glow origin-top"
          />

          {/* Milestones */}
          <div className="relative z-10">
            {EXPERIENCES.map((exp, i) => (
              <TimelineCard key={i} exp={exp} index={i} />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
