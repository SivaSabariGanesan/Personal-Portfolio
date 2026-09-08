// src/components/Hero.jsx
// Strong editorial hero — DM Serif Display headline, GSAP entrance sequence
// No particles, no gradients. Typography and whitespace do the work.

import React, { useEffect, useRef } from 'react';
import { gsap } from '../lib/scroll';
import { ArrowUpRight } from 'lucide-react';

export default function Hero() {
  const sectionRef   = useRef(null);
  const labelRef     = useRef(null);
  const line1Ref     = useRef(null);
  const line2Ref     = useRef(null);
  const line3Ref     = useRef(null);
  const bodyRef      = useRef(null);
  const ctaRef       = useRef(null);
  const metaRef      = useRef(null);
  const dividerRef   = useRef(null);
  const statsRef     = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 });

      // Label
      tl.fromTo(labelRef.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55 }
      );

      // Heading lines — slide up from clip
      [line1Ref, line2Ref, line3Ref].forEach((ref, i) => {
        tl.fromTo(
          ref.current,
          { y: '105%' },
          { y: '0%', duration: 0.85, ease: 'power3.out' },
          i === 0 ? '-=0.3' : '-=0.62'
        );
      });

      // Body
      tl.fromTo(bodyRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.4'
      );

      // CTAs
      tl.fromTo(ctaRef.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        '-=0.35'
      );

      // Divider + Stats
      tl.fromTo(dividerRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.7, transformOrigin: 'left', ease: 'power2.inOut' },
        '-=0.2'
      );

      tl.fromTo(statsRef.current?.children ? Array.from(statsRef.current.children) : [],
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
        '-=0.4'
      );

      // Meta
      tl.fromTo(metaRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.3'
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToWork = (e) => {
    e.preventDefault();
    const el = document.getElementById('work');
    const lenis = window.__lenis;
    if (lenis && el) lenis.scrollTo(el, { offset: -80, duration: 1.2 });
    else if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative pt-36 pb-20 md:pt-44 md:pb-28"
      style={{ background: 'var(--color-ivory)' }}
    >
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-14 lg:gap-x-12">

          {/* ── Left column: main editorial content ── */}
          <div className="lg:col-span-8">

            {/* Role label */}
            <div ref={labelRef} className="flex items-center gap-3 mb-8" style={{ opacity: 0 }}>
              <div className="section-rule">
                <span className="label-mono">Full Stack Developer</span>
              </div>
              <div className="flex items-center gap-1.5 ml-2">
                <span className="burgundy-dot" style={{ width: 6, height: 6 }} />
                <span className="label-mono" style={{ color: 'var(--color-burgundy)' }}>
                  Available
                </span>
              </div>
            </div>

            {/* Editorial headline — 3 lines with clip reveals */}
            <h1
              className="mb-8"
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 400,
                fontSize: 'clamp(3rem, 7vw, 6.5rem)',
                lineHeight: 1.03,
                letterSpacing: '-0.025em',
                color: 'var(--color-ink)',
              }}
              aria-label="I build systems that scale, with code that lasts."
            >
              <span className="line-reveal block">
                <span ref={line1Ref} className="line-reveal-inner">
                  I build systems
                </span>
              </span>
              <span className="line-reveal block">
                <span ref={line2Ref} className="line-reveal-inner">
                  that scale, with
                </span>
              </span>
              <span className="line-reveal block">
                <span ref={line3Ref} className="line-reveal-inner" style={{ color: 'var(--color-warm-gray)' }}>
                  code that lasts.
                </span>
              </span>
            </h1>

            {/* Body */}
            <p
              ref={bodyRef}
              className="body-lead mb-10 max-w-xl"
              style={{ opacity: 0 }}
            >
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

          {/* ── Right column: availability + contact ── */}
          <div
            ref={metaRef}
            className="lg:col-span-4 flex flex-col justify-end lg:pb-3"
            style={{ opacity: 0 }}
          >
            <div
              className="p-6 border"
              style={{ borderColor: 'var(--color-taupe)', background: 'var(--color-taupe-light)' }}
            >
              <div className="label-mono mb-5">Current status</div>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'Location',  value: 'Chennai, India' },
                  { label: 'Status',    value: 'Open to opportunities', highlight: true },
                  { label: 'Focus',     value: 'Full stack development' },
                  { label: 'Education', value: 'B.E. CSE, REC — 2027' },
                ].map(item => (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <span
                      className="label-mono"
                      style={{ color: 'var(--color-taupe)', fontSize: '0.6rem' }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="font-sans text-sm font-medium"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        color: item.highlight ? 'var(--color-burgundy)' : 'var(--color-ink)',
                        fontSize: '0.875rem',
                      }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5" style={{ borderTop: '1px solid var(--color-taupe)' }}>
                <a
                  href="mailto:asivasabariganesan@gmail.com"
                  className="link-burgundy text-sm font-sans"
                  style={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem' }}
                >
                  asivasabariganesan@gmail.com
                  <ArrowUpRight size={13} className="arrow-icon ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div
          ref={dividerRef}
          className="mt-16 mb-0"
          style={{ borderTop: '1px solid var(--color-taupe)', opacity: 0 }}
        />
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 pt-10"
          style={{ marginTop: '0' }}
        >
          {[
            { num: '10+',  label: 'Projects shipped' },
            { num: '14+',  label: 'Hackathons competed' },
            { num: '13k+', label: 'Users served' },
            { num: '1',    label: 'Industry internship' },
          ].map((stat, i) => (
            <div
              key={i}
              className="py-5 flex flex-col gap-1"
              style={{
                borderRight: i < 3 ? '1px solid var(--color-taupe)' : 'none',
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
