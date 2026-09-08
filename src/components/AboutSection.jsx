// src/components/AboutSection.jsx
// Engineering-precise about section — graphite/steel/slate palette

import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../lib/scroll';
import { fadeSlide } from '../lib/animations';

const TECHNOLOGIES = [
  'React.js', 'Next.js', 'Node.js', 'Python', 'Django',
  'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'TypeScript',
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const headerRef  = useRef(null);
  const col1Ref    = useRef(null);
  const col2Ref    = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      fadeSlide(
        headerRef.current?.children ? Array.from(headerRef.current.children) : [],
        sectionRef.current, { y: 18, stagger: 0.09, start: 'top 85%' }
      );
      fadeSlide(
        col1Ref.current?.children ? Array.from(col1Ref.current.children) : [],
        col1Ref.current, { y: 18, stagger: 0.07, start: 'top 82%' }
      );
      fadeSlide(
        col2Ref.current?.children ? Array.from(col2Ref.current.children) : [],
        col2Ref.current, { y: 18, stagger: 0.07, start: 'top 82%' }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-36"
      style={{
        borderTop: '1px solid var(--color-cool-gray)',
        background: 'var(--color-bg)',
      }}
    >
      <div className="page-container">

        <div ref={headerRef} className="mb-16 md:mb-20">
          <div className="section-rule mb-4">
            <span className="label-mono">About</span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'clamp(1.9rem, 4vw, 3.75rem)',
              lineHeight: 1.06,
              letterSpacing: '-0.02em',
              color: 'var(--color-graphite)',
              maxWidth: '26ch',
            }}
          >
            Engineering that earns trust, one system at a time.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Left: biography */}
          <div ref={col1Ref} className="lg:col-span-7 flex flex-col gap-6">
            <p className="body-lead" style={{ maxWidth: '55ch' }}>
              I'm a final-year Computer Science student based in Chennai, India.
              I focus on building reliable, well-engineered web applications and backend systems
              that hold up under real conditions — not just demos.
            </p>

            <p className="body-base" style={{ maxWidth: '52ch' }}>
              My work ranges from event management platforms serving thousands of concurrent users,
              to real-time kiosk systems with WebSocket-driven transaction pipelines.
              I care about correctness, performance, and software that doesn't quietly fail.
            </p>

            <p className="body-base" style={{ maxWidth: '52ch' }}>
              Outside of work, I spend time reading technical writing, competing in hackathons,
              and thinking carefully about engineering decisions that are harder to reverse.
            </p>

            {/* Philosophy block */}
            <div
              className="mt-2 py-6 pl-6"
              style={{ borderLeft: '2px solid var(--color-steel)' }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 400,
                  fontSize: '1.15rem',
                  lineHeight: 1.5,
                  color: 'var(--color-graphite)',
                  fontStyle: 'italic',
                }}
              >
                "I prefer boring solutions to interesting problems over interesting solutions
                to boring problems."
              </p>
            </div>

            <div className="flex items-center gap-5 mt-2">
              <a href="mailto:asivasabariganesan@gmail.com" className="btn-primary">
                Get in touch
              </a>
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="link-editorial flex items-center gap-1.5"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.875rem',
                  color: 'var(--color-charcoal)',
                }}
              >
                <span>GitHub profile</span>
                <ArrowUpRight size={14} className="arrow-icon" />
              </a>
            </div>
          </div>

          {/* Right: details */}
          <div ref={col2Ref} className="lg:col-span-5 flex flex-col gap-8">

            {/* Focus */}
            <div>
              <div
                className="label-mono mb-4 pb-3"
                style={{ borderBottom: '1px solid var(--color-cool-gray)' }}
              >
                Current Focus
              </div>
              <ul className="flex flex-col gap-3">
                {[
                  'Production-grade full-stack web applications',
                  'Backend API design and performance',
                  'Real-time systems with WebSockets',
                  'Deployment automation and DevOps workflows',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: '50%',
                        background: 'var(--color-steel)',
                        flexShrink: 0,
                        marginTop: '0.5rem',
                      }}
                    />
                    <span className="body-base" style={{ fontSize: '0.875rem' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div>
              <div
                className="label-mono mb-4 pb-3"
                style={{ borderBottom: '1px solid var(--color-cool-gray)' }}
              >
                Technologies
              </div>
              <div className="flex flex-wrap gap-2">
                {TECHNOLOGIES.map(tech => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            {/* Numbers */}
            <div className="surface-card">
              <div
                className="label-mono mb-5 pb-4"
                style={{ borderBottom: '1px solid var(--color-cool-gray)' }}
              >
                By the Numbers
              </div>
              <div className="grid grid-cols-2 gap-5">
                {[
                  { num: '13,000+', label: 'Users served' },
                  { num: '14+',     label: 'Hackathons' },
                  { num: '4,700+',  label: 'Registrations' },
                  { num: '3,400+',  label: 'QR validations' },
                ].map(stat => (
                  <div key={stat.label}>
                    <div
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontWeight: 400,
                        fontSize: '1.65rem',
                        lineHeight: 1,
                        color: 'var(--color-graphite)',
                        marginBottom: '0.3rem',
                      }}
                    >
                      {stat.num}
                    </div>
                    <div className="label-mono">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
