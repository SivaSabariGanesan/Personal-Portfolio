// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import ProjectGrid from '../components/ProjectGrid';
import SkillTable from '../components/SkillTable';
import ExperienceTimeline from '../components/ExperienceTimeline';
import AboutSection from '../components/AboutSection';
import ContactCard from '../components/ContactCard';

export default function Home() {
  return (
    <main className="relative">
      {/* 01: Hero */}
      <Hero />

      {/* 02: Selected Work */}
      <ProjectGrid />

      {/* 03: Stack */}
      <SkillTable />

      {/* 04: Experience Timeline */}
      <ExperienceTimeline />

      {/* 05: About */}
      <AboutSection />

      {/* 06: Contact */}
      <section id="contact" className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="code-label text-[#6F737D] mb-3">006 — INQUIRIES</div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#E8E8EA] font-sans leading-tight mb-4">
            Have a project in mind?
            <br />
            <span className="text-[#9B8AFB]">Let's talk.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#A1A4AD] max-w-lg mb-8 font-sans">
            I'm currently available for engineering roles, technical contract work,
            and software collaboration. Drop me a note and I'll respond within 24 hours.
          </p>

          <ContactCard />
        </div>
      </section>
    </main>
  );
}
