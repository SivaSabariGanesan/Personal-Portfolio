// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import ProjectGrid from '../components/ProjectGrid';
import SkillTable from '../components/SkillTable';
import AboutSection from '../components/AboutSection';
import ContributionHeatmap from '../components/ContributionHeatmap';
import ContactCard from '../components/ContactCard';

export default function Home() {
  return (
    <main className="relative">
      {/* Left Vertical Watermark Rail (visible on 2xl screens matching screenshot) */}
      <aside className="hidden 2xl:flex fixed left-6 top-1/3 z-30 flex-col items-center gap-6 select-none pointer-events-none opacity-40">
        <span className="text-[11px] font-mono text-muted">01</span>
        <div className="h-16 w-px bg-border" />
        <span
          className="text-[10px] font-mono tracking-[0.25em] text-muted uppercase whitespace-nowrap"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          BUILD • LEARN • IMPROVE
        </span>
      </aside>

      {/* #home */}
      <Hero />

      {/* #projects */}
      <ProjectGrid />

      {/* #skills */}
      <SkillTable />

      {/* #about */}
      <AboutSection />

      {/* #activity */}
      <section id="activity" className="py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <ContributionHeatmap />
        </div>
      </section>

      {/* #contact */}
      <section id="contact" className="py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-white text-xl sm:text-2xl font-bold font-mono">
              <span className="text-gold mr-1">#</span>contact
            </h2>
            <span className="text-muted text-xs sm:text-sm font-mono">
              Let's build something together.
            </span>
          </div>
          <ContactCard />
        </div>
      </section>
    </main>
  );
}
