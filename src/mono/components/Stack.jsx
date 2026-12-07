// Tools and experience: two plain typographic tables with rules that draw in.
import { useEffect, useRef } from 'react';
import { gsap, EASE } from '../motion';
import { SKILLS, EXPERIENCE } from '../data';

export default function Stack() {
  const root = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.table-row').forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 90%' } });
        tl.from(row.querySelector('.rule'), { scaleX: 0, transformOrigin: 'left', duration: 1.2, ease: 'expo.inOut' }).from(
          row.querySelectorAll('.cell'),
          { y: 24, opacity: 0, duration: 0.9, stagger: 0.06, ease: EASE },
          '-=0.8'
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      <section className="table-section wrap" id="experience">
        <div className="section-head">
          <p className="label">Experience</p>
        </div>
        <ul>
          {EXPERIENCE.map((e) => (
            <li key={e.role} className="table-row exp-row">
              <span className="rule" aria-hidden="true" />
              <span className="cell exp-years">{e.years}</span>
              <span className="cell exp-role">
                {e.role}
                <em>{e.org}</em>
              </span>
              <span className="cell exp-detail">{e.detail}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="table-section wrap" id="stack">
        <div className="section-head">
          <p className="label">Tools I use</p>
        </div>
        <ul>
          {SKILLS.map((s) => (
            <li key={s.label} className="table-row skill-row">
              <span className="rule" aria-hidden="true" />
              <span className="cell skill-label">{s.label}</span>
              <span className="cell skill-items">
                {s.items.map((it, i) => (
                  <span key={it}>
                    {it}
                    {i < s.items.length - 1 && <i aria-hidden="true"> / </i>}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
