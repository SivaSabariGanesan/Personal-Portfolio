// src/components/Hero.jsx
// Architectural editorial hero — graphite + steel blue palette
// GSAP entrance: label → headline lines → body → CTAs → stats

import React, { useEffect, useRef } from 'react';
import { gsap } from '../lib/scroll';
import { ArrowUpRight } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef(null);
  const labelRef   = useRef(null);
  const line1Ref   = useRef(null);
  const line2Ref   = useRef(null);
  const line3Ref   = useRef(null);
  const bodyRef    = useRef(null);
  const ctaRef     = useRef(null);
  const metaRef    = useRef(null);
  const dividerRef = useRef(null);
  const statsRef   = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });

      tl.fromTo(labelRef.current,
        { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }
      );

      [line1Ref, line2Ref, line3Ref].forEach((ref, i) => {
        tl.fromTo(
          ref.current,
          { y: '106%' },
          { y: '0%', duration: 0.8, ease: 'power3.out' },
          i === 0 ? '-=0.25' : '-=0.6'
        );
      });

      tl.fromTo(bodyRef.current,
        { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 },
        '-=0.38'
      );
      tl.fromTo(ctaRef.current,
        { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 },
        '-=0.3'
      );
      tl.fromTo(dividerRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.65, transformOrigin: 'left', ease: 'power2.inOut' },
        '-=0.15'
      );
      tl.fromTo(
        statsRef.current?.children ? Array.from(statsRef.current.children) : [],
        { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.09 },
        '-=0.4'
      );
      tl.fromTo(metaRef.current,
        { opacity: 0 }, { opacity: 1, duration: 0.45 },
        '-=0.3'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToWork = (e) => {
    e.preventDefault();
    const el = document.getElementById('work');
    const lenis = window.__lenis;
    if (lenis && el) lenis.scrollTo(el, { offset: -80, duration: 1.1 });
    else if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative pt-36 pb-20 md:pt-44 md:pb-28"
      style={{ background: 'var(--color-bg)' }}
    >
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-10">

          {/* ── Left: main content ── */}
          <div className="lg:col-span-8">

            {/* Role label */}
            <div ref={labelRef} className="flex items-center gap-3 mb-8" style={{ opacity: 0 }}>
              <div className="section-rule">
                <span className="label-mono">Full Stack Developer</span>
              </div>
              <div className="flex items-center gap-1.5 ml-1">
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: '50%',
                    background: 'var(--color-steel)',
                    display: 'inline-block',
                  }}
                />
                <span className="label-mono" style={{ color: 'var(--color-steel)' }}>
                  Available
                </span>
              </div>
            </div>

            {/* Headline — 3 clip-reveal lines */}
            <h1
              className="mb-8"
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 400,
                fontSize: 'clamp(3rem, 7vw, 6.5rem)',
                lineHeight: 1.03,
                letterSpacing: '-0.025em',
                color: 'var(--color-graphite)',
              }}
              aria-label="I build systems that scale, with code that lasts."
            >
              <span className="line-reveal block">
                <span ref={line1Ref} className="line-reveal-inner">I build systems</span>
              </span>
              <span className="line-reveal block">
                <span ref={line2Ref} className="line-reveal-inner">that scale, with</span>
              </span>
              <span className="line-reveal block">
                <span ref={line3Ref} className="line-reveal-inner" style={{ color: 'var(--color-slate)' }}>
                  code that lasts.
                </span>
              </span>
            </h1>

            {/* Body */}
            <p ref={bodyRef} className="body-lead mb-10 max-w-xl" style={{ opacity: 0 }}>
              Final-year CS student from Chennai building production-grade web platforms and APIs.
              I work across the full stack — from data modelling and backend services to the last
              pixel of the interface.
            </p>

            {/* CTAs */}
            <div ref={ctaRef} className="flex flex-wrap items-center gap-4" style={{ opacity: 0 }}>
              <a href="#work" onClick={scrollToWork} className="btn-primary">
                View my work
              </a>
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost flex items-center gap-1.5"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} className="arrow-icon" />
              </a>
            </div>
          </div>

          {/* ── Right: status panel ── */}
          <div
            ref={metaRef}
            className="lg:col-span-4 flex flex-col justify-end lg:pb-2"
            style={{ opacity: 0 }}
          >
            <div className="surface-card">
              <div
                className="label-mono mb-5 pb-4"
                style={{ borderBottom: '1px solid var(--color-cool-gray)' }}
              >
                Current Status
              </div>

              <div className="flex flex-col gap-4">
                {[
                  { label: 'Location',  value: 'Chennai, India' },
                  { label: 'Status',    value: 'Open to opportunities', accent: true },
                  { label: 'Focus',     value: 'Full stack development' },
                  { label: 'Education', value: 'B.E. CSE, REC — 2027' },
                ].map(item => (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <span className="label-mono" style={{ color: 'var(--color-cool-gray)', fontSize: '0.6rem' }}>
                      {item.label}
                    </span>
                    <span
                      className="font-sans text-sm"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        color: item.accent ? 'var(--color-steel)' : 'var(--color-graphite)',
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5" style={{ borderTop: '1px solid var(--color-cool-gray)' }}>
                <a
                  href="mailto:asivasabariganesan@gmail.com"
                  className="link-steel text-sm"
                  style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }}
                >
                  asivasabariganesan@gmail.com
                  <ArrowUpRight size={12} className="arrow-icon ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div
          ref={dividerRef}
          className="mt-16"
          style={{ borderTop: '1px solid var(--color-cool-gray)', opacity: 0 }}
        />
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 pt-10">
          {[
            { num: '10+',  label: 'Projects shipped' },
            { num: '14+',  label: 'Hackathons competed' },
            { num: '13k+', label: 'Users served' },
            { num: '1',    label: 'Industry internship' },
          ].map((stat, i) => (
            <div
              key={i}
              className="py-5 flex flex-col gap-1.5"
              style={{
                borderRight: i < 3 ? '1px solid var(--color-cool-gray)' : 'none',
                paddingRight: i < 3 ? 'clamp(1rem, 3vw, 2.5rem)' : 0,
                paddingLeft: i > 0 ? 'clamp(1rem, 3vw, 2.5rem)' : 0,
              }}
            >
              <span className="stat-number">{stat.num}</span>
              <span className="label-mono">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
