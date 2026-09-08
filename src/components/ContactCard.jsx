// src/components/ContactCard.jsx
// Extremely simple editorial contact section — large heading, email, links

import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../lib/scroll';
import { fadeSlide } from '../lib/animations';

const LINKS = [
  { label: 'Email',    value: 'asivasabariganesan@gmail.com', href: 'mailto:asivasabariganesan@gmail.com' },
  { label: 'GitHub',   value: 'github.com/SivaSabariGanesan',  href: 'https://github.com/SivaSabariGanesan' },
  { label: 'LinkedIn', value: 'linkedin.com/in/siva-sabari-ganesan', href: 'https://linkedin.com/in/siva-sabari-ganesan-a-b3288a28b' },
  { label: 'Phone',    value: '+91 93608 32153',              href: 'tel:+919360832153' },
];

export default function ContactCard() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      fadeSlide(
        ref.current?.children ? Array.from(ref.current.children) : [],
        ref.current,
        { y: 16, stagger: 0.08, start: 'top 88%' }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="max-w-lg">
      {LINKS.map((link, i) => (
        <a
          key={link.label}
          href={link.href}
          target={link.href.startsWith('http') ? '_blank' : undefined}
          rel="noreferrer"
          className="group flex items-center justify-between py-5"
          style={{
            borderBottom: i < LINKS.length - 1 ? '1px solid var(--color-taupe)' : 'none',
            textDecoration: 'none',
          }}
        >
          <div className="flex flex-col gap-0.5">
            <span
              className="label-mono"
              style={{ color: 'var(--color-taupe)', fontSize: '0.6rem' }}
            >
              {link.label}
            </span>
            <span
              className="font-sans text-sm font-medium transition-colors duration-200"
              style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-ink)', fontSize: '0.9375rem' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--color-burgundy)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-ink)'}
            >
              {link.value}
            </span>
          </div>
          <ArrowUpRight
            size={16}
            className="arrow-icon opacity-40 group-hover:opacity-100 transition-opacity duration-200"
            style={{ color: 'var(--color-warm-gray)', flexShrink: 0 }}
          />
        </a>
      ))}
    </div>
  );
}
