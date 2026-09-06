// src/pages/AboutMe.jsx
import React from 'react';
import heroPortrait from '../assets/hero_portrait.jpg';
import SkillTable from '../components/SkillTable';
import { funFacts } from '../data/skills';
import { PageHeader, SectionHeader, DotGrid, OverlappingSquares } from '../components/GeometricDecorations';
import { GraduationCap, Briefcase, MapPin, Award, CheckCircle2 } from 'lucide-react';

function TimelineItem({ icon: Icon, title, subtitle, period, points }) {
  return (
    <div className="border border-border/80 bg-card rounded-lg p-5 mb-4 hover:border-primary/50 transition-all duration-200">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-md bg-primary/10 border border-primary/30 text-accent">
            <Icon size={18} />
          </div>
          <div>
            <h3 className="text-white font-bold text-base font-mono">{title}</h3>
            <p className="text-muted text-xs font-sans">{subtitle}</p>
          </div>
        </div>
        <span className="text-muted text-xs border border-border/60 rounded px-2 py-0.5 font-mono">
          {period}
        </span>
      </div>

      {points && (
        <ul className="mt-3 flex flex-col gap-2 border-t border-border/40 pt-3">
          {points.map((pt, i) => (
            <li key={i} className="flex items-start gap-2 text-gray text-xs sm:text-sm leading-relaxed font-sans">
              <span className="text-accent mt-0.5 flex-shrink-0 font-mono">&gt;</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function AboutMe() {
  return (
    <main className="py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Page Header: /about-me Who am I? */}
        <PageHeader title="about-me" subtitle="Background, engineering journey & credentials" />

        {/* Top Bio Section with Real Photo */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          {/* Left: Bio Text */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <h2 className="text-white text-xl sm:text-2xl font-bold mb-4 font-mono">
              Hello, I'm <span className="text-primary">Siva</span>!
            </h2>

            <p className="text-gray text-sm sm:text-base leading-relaxed mb-4 font-sans">
              I'm a final-year Computer Science Engineering student and full-stack developer based in Chennai, India. I focus on developing robust, responsive web platforms and scalable backends that provide seamless user experiences.
            </p>

            <p className="text-gray text-sm sm:text-base leading-relaxed mb-6 font-sans">
              Transforming architectural requirements into reliable, beautiful software is what drives me. I've built high-traffic platforms serving over 13,000+ users, engineered real-time payment pipelines with PayU &amp; Razorpay, and won 1st place in national-level collegiate hackathons.
            </p>

            <div className="flex items-center gap-2 text-muted text-xs font-mono">
              <MapPin size={14} className="text-accent" />
              <span>Chennai, Tamil Nadu, India</span>
            </div>
          </div>

          {/* Right: Real Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[280px] sm:max-w-[320px]">
              {/* Dot grid */}
              <div className="absolute -top-3 -right-3 z-0 pointer-events-none opacity-40">
                <DotGrid rows={4} cols={4} />
              </div>

              {/* Photo Box */}
              <div className="relative z-10 rounded-lg overflow-hidden border border-border/80 bg-card shadow-xl group">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={heroPortrait}
                    alt="Siva Sabari Ganesan"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3 border-t border-border/70 bg-card-dark text-xs text-gray font-mono flex items-center justify-between">
                  <span>Full Stack Engineer</span>
                  <span className="text-accent">Chennai, IN</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* #skills */}
        <section className="mb-16">
          <SectionHeader title="skills" className="mb-8" />
          <SkillTable showDecorations={true} />
        </section>

        {/* #my-fun-facts */}
        <section className="mb-16">
          <SectionHeader title="my-fun-facts" className="mb-8" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Badges on left */}
            <div className="lg:col-span-8 flex flex-wrap gap-2.5">
              {funFacts.map((fact) => (
                <div
                  key={fact.text}
                  className="border border-border/80 bg-card rounded-md px-3 py-1.5 text-gray text-xs sm:text-sm hover:border-primary/50 hover:text-white transition-all cursor-default flex items-center gap-2"
                >
                  <span>{fact.icon}</span>
                  <span className="font-mono">{fact.text}</span>
                </div>
              ))}
            </div>

            {/* Geometric art on right */}
            <div className="lg:col-span-4 relative hidden lg:flex items-center justify-center min-h-[140px]">
              <div className="absolute top-2 left-6">
                <OverlappingSquares />
              </div>
              <div className="absolute bottom-2 right-8 opacity-60">
                <DotGrid rows={4} cols={5} />
              </div>
            </div>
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
                'Website Lead for Titanium Fest (13,000+ registered users)',
                '1st Place Winner at Saveetha Engineering College Hackathon',
              ]}
            />
          </div>
        </section>

      </div>
    </main>
  );
}
