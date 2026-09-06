// src/pages/Home.jsx
import Hero from '../components/Hero';
import QuoteBlock from '../components/QuoteBlock';
import ProjectGrid from '../components/ProjectGrid';
import SkillTable from '../components/SkillTable';
import AboutSection from '../components/AboutSection';
import SectionDivider from '../components/SectionDivider';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { Github } from '../components/BrandIcons';

function SkillsPreview() {
  return (
    <section id="skills" className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="section-heading">#skills</h2>
          <Link
            to="/about-me"
            className="flex items-center gap-1 text-muted text-xs hover:text-accent transition-colors group"
          >
            View all
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <SkillTable preview />
      </div>
    </section>
  );
}

function ContactsPreview() {
  return (
    <section id="contacts" className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2 className="section-heading mb-4">#contacts</h2>

        <p className="text-muted text-sm md:text-base mb-8 max-w-lg">
          Let's build something amazing together.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:asivasabariganesan@gmail.com"
            className="btn-outline group"
          >
            <Mail size={14} />
            asivasabariganesan@gmail.com
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://github.com/SivaSabariGanesan"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost group"
          >
            <Github size={14} />
            GitHub
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <Link to="/contacts" className="btn-ghost group">
            View all contacts
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <QuoteBlock />
      <SectionDivider />
      <ProjectGrid />
      <SectionDivider />
      <SkillsPreview />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <ContactsPreview />
    </main>
  );
}
