// src/pages/Home.jsx
// Peak Architectural Editorial Portfolio Home Page with Lenis scroll and 3D scenes

import React, { useEffect, useRef } from 'react';
import Hero from '../components/Hero';
import ProjectGrid from '../components/ProjectGrid';
import AboutSection from '../components/AboutSection';
import ExperienceTimeline from '../components/ExperienceTimeline';
import ContactCard from '../components/ContactCard';
import { gsap } from '../lib/scroll';
import { fadeSlide } from '../lib/animations';
import { ArrowUpRight, Send, Sparkles, MessageSquare } from 'lucide-react';

function ContactSection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      fadeSlide(
        ref.current?.children ? Array.from(ref.current.children) : [],
        ref.current,
        { y: 22, stagger: 0.09, start: 'top 85%' }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      className="py-24 md:py-36 relative overflow-hidden"
      style={{
        borderTop: '1px solid var(--color-cool-gray)',
        background: 'var(--color-bg)',
      }}
    >
      <div className="page-container relative z-10">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Heading column */}
          <div className="lg:col-span-6">
            <div className="section-rule mb-4">
              <span className="label-mono">Initiate Collaboration</span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 400,
                fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
                lineHeight: 1.04,
                letterSpacing: '-0.025em',
                color: 'var(--color-graphite)',
                maxWidth: '18ch',
                marginBottom: '1.25rem',
              }}
            >
              Have a challenging system in mind?
            </h2>
            <p className="body-lead mb-8 text-slate" style={{ maxWidth: '44ch' }}>
              I am currently open to full-stack engineering positions, contract development,
              and high-impact technical initiatives. If you are building something ambitious,
              let's connect.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="mailto:asivasabariganesan@gmail.com"
                className="btn-primary flex items-center gap-2 group shadow-sm hover:shadow-md"
                data-cursor="EMAIL"
              >
                <Send size={15} />
                <span>Transmit Email</span>
                <ArrowUpRight size={13} className="arrow-icon group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost flex items-center gap-2"
                data-cursor="LINKEDIN"
              >
                <MessageSquare size={14} className="text-steel" />
                <span>LinkedIn Message</span>
              </a>
            </div>
          </div>

          {/* 3D Hub column */}
          <div className="lg:col-span-6">
            <ContactCard />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main style={{ background: 'var(--color-bg)' }}>
      <Hero />
      <ProjectGrid />
      <AboutSection />
      <ExperienceTimeline />
      <ContactSection />
    </main>
  );
}
