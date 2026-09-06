// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import QuoteBlock from '../components/QuoteBlock';
import ProjectGrid from '../components/ProjectGrid';
import SkillTable from '../components/SkillTable';
import AboutSection from '../components/AboutSection';
import ContactCard from '../components/ContactCard';
import { SectionHeader } from '../components/GeometricDecorations';

export default function Home() {
  return (
    <main>
      <Hero />
      <QuoteBlock />

      {/* #projects */}
      <ProjectGrid />

      {/* #skills */}
      <section id="skills" className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <SectionHeader title="skills" className="mb-10" />
          <SkillTable showDecorations={true} />
        </div>
      </section>

      {/* #about-me */}
      <section id="about-me" className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <SectionHeader title="about-me" className="mb-10" />
          <AboutSection />
        </div>
      </section>

      {/* #contacts */}
      <section id="contacts" className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <SectionHeader title="contacts" className="mb-10" />
          <ContactCard />
        </div>
      </section>
    </main>
  );
}
