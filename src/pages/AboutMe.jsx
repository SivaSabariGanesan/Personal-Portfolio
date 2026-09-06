// src/pages/AboutMe.jsx
import React from 'react';
import developerIllustration from '../assets/developer_illustration.jpg';
import SkillTable from '../components/SkillTable';
import { funFacts } from '../data/skills';
import { PageHeader, SectionHeader, DotGrid, OverlappingSquares } from '../components/GeometricDecorations';
import { GraduationCap, Briefcase, MapPin } from 'lucide-react';

function TimelineItem({ icon: Icon, title, subtitle, period, points }) {
  return (
    <div className="border border-gray bg-bg p-5 mb-4 hover:border-primary transition-colors">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 border border-primary text-primary">
            <Icon size={16} />
          </div>
          <div>
            <h3 className="text-white font-bold text-base">{title}</h3>
            <p className="text-gray text-xs">{subtitle}</p>
          </div>
        </div>
        <span className="text-gray text-xs border border-gray px-2 py-1">
          {period}
        </span>
      </div>

      {points && (
        <ul className="mt-3 flex flex-col gap-1.5 border-t border-gray/20 pt-3">
          {points.map((pt, i) => (
            <li key={i} className="flex items-start gap-2 text-gray text-xs sm:text-sm leading-relaxed">
              <span className="text-primary mt-0.5 flex-shrink-0">&gt;</span>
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
    <main className="py-10 md:py-14">
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        {/* Page Header: /about-me Who am I? */}
        <PageHeader title="about-me" subtitle="Who am I?" />

        {/* Top Bio Section with Developer Illustration */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center mb-20">
          {/* Left: Bio Text */}
          <div className="md:col-span-7 flex flex-col items-start">
            <h2 className="text-white text-lg md:text-xl font-bold mb-4">
              Hello, i'm Siva!
            </h2>

            <p className="text-gray text-sm md:text-base leading-relaxed mb-4">
              I'm a self-taught full-stack and front-end developer based in Chennai, India.
              I can develop responsive websites from scratch and raise them into modern,
              clean, and user-friendly web experiences.
            </p>

            <p className="text-gray text-sm md:text-base leading-relaxed mb-6">
              Transforming creativity and system architecture into elegant web platforms
              has been my passion. I've built platforms serving over 13,000+ users,
              engineered high-concurrency payment and ticketing systems, and competed
              in 14+ national hackathons. I always strive to master the newest technologies.
            </p>

            <div className="flex items-center gap-2 text-gray text-xs">
              <MapPin size={14} className="text-primary" />
              <span>Chennai, Tamil Nadu, India</span>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="md:col-span-5 flex justify-center md:justify-end relative">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
              {/* Dot grid */}
              <div className="absolute -top-4 -left-4 z-20 pointer-events-none">
                <DotGrid rows={5} cols={5} />
              </div>

              {/* Purple frame */}
              <div className="absolute -bottom-4 -right-4 w-28 h-28 border border-primary pointer-events-none z-0" />

              {/* Image box */}
              <div className="relative z-10 border border-gray overflow-hidden bg-bg">
                <img
                  src={developerIllustration}
                  alt="Siva Sabari Ganesan"
                  className="w-full h-auto object-cover object-center aspect-square"
                />
              </div>
            </div>
          </div>
        </section>

        {/* #skills */}
        <section className="mb-20">
          <SectionHeader title="skills" className="mb-10" />
          <SkillTable showDecorations={true} />
        </section>

        {/* #my-fun-facts */}
        <section className="mb-20">
          <SectionHeader title="my-fun-facts" className="mb-10" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Badges on left */}
            <div className="lg:col-span-8 flex flex-wrap gap-3">
              {funFacts.map((fact) => (
                <div
                  key={fact.text}
                  className="border border-gray px-3 py-2 text-gray text-xs sm:text-sm hover:border-primary hover:text-white transition-colors cursor-default"
                >
                  <span className="mr-2">{fact.icon}</span>
                  <span>{fact.text}</span>
                </div>
              ))}
            </div>

            {/* Geometric art on right */}
            <div className="lg:col-span-4 relative hidden lg:flex items-center justify-center min-h-[160px]">
              <div className="absolute top-2 left-6">
                <OverlappingSquares />
              </div>
              <div className="absolute bottom-2 right-8">
                <DotGrid rows={4} cols={5} />
              </div>
            </div>
          </div>
        </section>

        {/* Timeline: Experience & Education */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
