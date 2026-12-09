// src/pages/AboutMe.jsx
// Peak Architectural Editorial About Me Page with 3D elements and theme palette

import React from 'react';
import heroPortrait from '../assets/hero_portrait.jpg';
import SkillTable from '../components/SkillTable';
import { funFacts } from '../data/skills';
import { PageHeader, SectionHeader } from '../components/GeometricDecorations';
import { GraduationCap, Briefcase, MapPin, Award, CheckCircle2 } from 'lucide-react';
import Tilt3D from '../components/Tilt3D';

function TimelineItem({ icon: Icon, title, subtitle, period, points }) {
  return (
    <Tilt3D
      className="glass-card rounded-xl p-6 mb-5 border border-cool-gray hover:border-steel transition-all duration-300 shadow-sm"
      maxTilt={5}
      scale={1.01}
    >
      <div style={{ transform: 'translateZ(12px)' }}>
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-steel/15 text-steel">
              <Icon size={18} />
            </div>
            <div>
              <h3 className="text-graphite font-serif font-medium text-lg">{title}</h3>
              <p className="text-slate text-xs font-sans">{subtitle}</p>
            </div>
          </div>
          <span className="text-slate text-xs border border-cool-gray bg-surface rounded px-2.5 py-0.5 font-mono">
            {period}
          </span>
        </div>

        {points && (
          <ul className="mt-4 flex flex-col gap-2 border-t border-cool-gray/70 pt-3">
            {points.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5 text-charcoal text-xs sm:text-sm leading-relaxed font-sans">
                <CheckCircle2 size={13} className="text-steel shrink-0 mt-1" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Tilt3D>
  );
}

export default function AboutMe() {
  return (
    <main className="py-12 md:py-16" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Page Header */}
        <PageHeader title="about-me" subtitle="Background, engineering journey & credentials" />

        {/* Top Bio Section with Real Photo */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center mb-20">
          {/* Left: Bio Text */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <h2 className="text-graphite text-2xl sm:text-3xl font-serif font-medium mb-4">
              Engineering with clarity, speed, and precision.
            </h2>

            <p className="body-lead text-charcoal leading-relaxed mb-4">
              I'm a final-year Computer Science Engineering student and full-stack developer based in Chennai, India. I focus on developing robust, responsive web platforms and scalable backends that provide seamless user experiences.
            </p>

            <p className="body-base text-slate leading-relaxed mb-6">
              Transforming complex distributed requirements into reliable, beautiful software is what drives me. I've built high-traffic platforms serving over 13,000+ users, engineered real-time payment pipelines with PayU &amp; Razorpay, and won 1st place in national collegiate hackathons.
            </p>

            <div className="flex items-center gap-2 text-slate text-xs font-mono bg-surface px-3 py-1.5 rounded-md border border-cool-gray">
              <MapPin size={14} className="text-steel" />
              <span>Chennai, Tamil Nadu, India · UTC +5:30</span>
            </div>
          </div>

          {/* Right: 3D Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <Tilt3D
              className="w-full max-w-[290px] sm:max-w-[320px] rounded-2xl overflow-hidden glass-card border border-cool-gray shadow-xl group"
              maxTilt={10}
              scale={1.03}
              spotlightColor="rgba(49, 90, 114, 0.2)"
            >
              <div style={{ transform: 'translateZ(20px)' }}>
                <div className="aspect-[4/5] overflow-hidden bg-surface">
                  <img
                    src={heroPortrait}
                    alt="Siva Sabari Ganesan"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3.5 border-t border-cool-gray bg-surface text-xs text-graphite font-mono flex items-center justify-between">
                  <span className="font-semibold">Siva Sabari Ganesan</span>
                  <span className="text-steel font-medium">B.E. CSE 2027</span>
                </div>
              </div>
            </Tilt3D>
          </div>
        </section>

        {/* Fun Facts 3D Grid */}
        <section className="mb-20">
          <SectionHeader title="developer-dna" className="mb-8" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {funFacts.map((fact) => (
              <Tilt3D
                key={fact.text}
                className="glass-card rounded-xl p-3.5 border border-cool-gray/80 hover:border-steel transition-all cursor-default flex items-center gap-2.5 shadow-sm"
                maxTilt={6}
                scale={1.02}
              >
                <span className="text-xl">{fact.icon}</span>
                <span className="font-mono text-xs font-medium text-graphite">{fact.text}</span>
              </Tilt3D>
            ))}
          </div>
        </section>

        {/* Timeline: Experience & Education */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <SectionHeader title="experience" className="mb-6" />
            <TimelineItem
              icon={Briefcase}
              title="Full Stack Developer Intern"
              subtitle="WeDigi Studio"
              period="Dec 2025 – Feb 2026"
              points={[
                'Engineered responsive React.js interfaces with pixel-perfect design precision',
                'Developed performant FastAPI REST endpoints and optimized database schemas',
                'Handled production builds and automated deployments via Coolify PaaS',
              ]}
            />
          </div>

          <div>
            <SectionHeader title="education" className="mb-6" />
            <TimelineItem
              icon={GraduationCap}
              title="B.E. Computer Science"
              subtitle="Rajalakshmi Engineering College"
              period="Aug 2023 – May 2027"
              points={[
                'Specializing in full-stack web platforms and system design',
                'Engineering Lead for REC campus platforms (13,000+ registered users)',
                '1st Place Winner at Saveetha Engineering College Hackathon',
              ]}
            />
          </div>
        </section>

      </div>
    </main>
  );
}
