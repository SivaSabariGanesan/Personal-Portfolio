// src/pages/Home.jsx
import React, { useEffect, useRef } from 'react';
import Hero from '../components/Hero';
import ProjectGrid from '../components/ProjectGrid';
import AboutSection from '../components/AboutSection';
import ExperienceTimeline from '../components/ExperienceTimeline';
import ContactCard from '../components/ContactCard';
import { gsap } from '../lib/scroll';
import { fadeSlide } from '../lib/animations';
import { ArrowUpRight } from 'lucide-react';

function ContactSection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      fadeSlide(
        ref.current?.children ? Array.from(ref.current.children) : [],
        ref.current,
        { y: 20, stagger: 0.12, start: 'top 85%' }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      className="py-24 md:py-36"
      style={{ borderTop: '1px solid var(--color-taupe)', background: 'var(--color-ivory)' }}
    >
      <div className="page-container">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Heading */}
          <div className="lg:col-span-7">
            <div className="section-rule mb-4">
              <span className="label-mono">Contact</span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 400,
                fontSize: 'clamp(2.4rem, 5vw, 4.5rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: 'var(--color-ink)',
                maxWidth: '20ch',
                marginBottom: '1.25rem',
              }}
            >
              Have a project in mind?
            </h2>
            <p className="body-lead mb-8" style={{ maxWidth: '42ch' }}>
              I'm currently available for engineering roles, contract work, and technical
              collaboration. Reach out — I respond within a day.
            </p>
            <a
              href="mailto:asivasabariganesan@gmail.com"
              className="btn-primary"
              style={{ alignSelf: 'flex-start' }}
            >
              Send a message
            </a>
          </div>

          {/* Links */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <ContactCard />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main style={{ background: 'var(--color-ivory)' }}>
      <Hero />
      <ProjectGrid />
      <AboutSection />
      <ExperienceTimeline />
      <ContactSection />
    </main>
  );
}
