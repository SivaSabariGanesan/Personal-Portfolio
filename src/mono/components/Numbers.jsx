// Inverted (white) section: the panel opens from an inset rounded box to full
// bleed as it scrolls in, and the figures count up.
import { useEffect, useRef } from 'react';
import { gsap, EASE } from '../motion';
import { NUMBERS } from '../data';

export default function Numbers() {
  const root = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.numbers-panel',
        { clipPath: 'inset(8% 6% 8% 6% round 28px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'top 20%', scrub: true },
        }
      );
      root.current.querySelectorAll('.num-value').forEach((el) => {
        const end = Number(el.dataset.value);
        const o = { v: 0 };
        el.textContent = '0';
        gsap.to(o, {
          v: end,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
          onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-US')),
        });
      });
      gsap.from('.num', {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.08,
        ease: EASE,
        scrollTrigger: { trigger: '.nums', start: 'top 85%' },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="numbers" aria-label="In numbers">
      <div className="numbers-panel">
        <div className="wrap">
          <div className="section-head">
            <p className="label">In numbers</p>
            <p className="label dim">2023 — now</p>
          </div>
          <ul className="nums">
            {NUMBERS.map((n) => (
              <li key={n.label} className="num">
                <strong>
                  {n.prefix}
                  <span className="num-value" data-value={n.value}>
                    {n.value.toLocaleString('en-US')}
                  </span>
                  {n.suffix}
                </strong>
                <span>{n.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
