// Selected work: a typographic list. Hovering a row floats a card with the
// project's headline number next to the cursor; clicking opens the details.
import { useEffect, useRef, useState } from 'react';
import { gsap, EASE, ScrollTrigger } from '../motion';
import { WORK, OTHER_WORK } from '../data';

function Details({ p, open }) {
  const ref = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    const el = ref.current;
    if (first.current) {
      first.current = false;
      gsap.set(el, { height: open ? 'auto' : 0 });
      return;
    }
    gsap.to(el, { height: open ? 'auto' : 0, duration: 0.8, ease: 'expo.inOut', onComplete: () => ScrollTrigger.refresh() });
    if (open) gsap.from(el.querySelectorAll('.reveal'), { y: 30, opacity: 0, duration: 0.8, stagger: 0.05, delay: 0.2, ease: EASE });
  }, [open]);

  return (
    <div ref={ref} className="work-details" id={`work-${p.id}`} aria-hidden={!open}>
      <div className="work-details-inner">
        <div className="work-cols">
          <div className="reveal">
            <p className="label">Problem</p>
            <p>{p.problem}</p>
          </div>
          <div className="reveal">
            <p className="label">What I built</p>
            <p>{p.solution}</p>
          </div>
          <div className="reveal">
            <p className="label">Result</p>
            <p>{p.result}</p>
          </div>
        </div>
        <ul className="work-stats reveal">
          {p.stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
        <div className="work-foot reveal">
          <p className="work-tags">{p.tags.join(' / ')}</p>
          <div className="work-links">
            {p.links.live && (
              <a href={p.links.live} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
                Visit site ↗
              </a>
            )}
            {p.links.github && (
              <a href={p.links.github} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
                GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const root = useRef(null);
  const card = useRef(null);
  const [open, setOpen] = useState(null);
  const [hover, setHover] = useState(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.work-row').forEach((row) => {
        gsap.from(row.querySelector('.rule'), {
          scaleX: 0,
          transformOrigin: 'left',
          duration: 1.3,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: row, start: 'top 90%' },
        });
        gsap.from(row.querySelectorAll('.work-head > *'), {
          yPercent: 100,
          opacity: 0,
          duration: 1,
          stagger: 0.06,
          ease: EASE,
          scrollTrigger: { trigger: row, start: 'top 88%' },
        });
      });
      gsap.from('.other li', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: EASE,
        scrollTrigger: { trigger: '.other', start: 'top 85%' },
      });
    });

    // Floating card follows the pointer on fine-pointer devices.
    mm.add('(pointer: fine)', () => {
      const xTo = gsap.quickTo(card.current, 'x', { duration: 0.6, ease: 'power3' });
      const yTo = gsap.quickTo(card.current, 'y', { duration: 0.6, ease: 'power3' });
      const move = (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };
      window.addEventListener('pointermove', move);
      return () => window.removeEventListener('pointermove', move);
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    gsap.to(card.current, {
      scale: hover !== null ? 1 : 0,
      autoAlpha: hover !== null ? 1 : 0,
      duration: 0.4,
      ease: 'power3.out',
    });
  }, [hover]);

  const hovered = WORK.find((p) => p.id === hover);

  return (
    <section ref={root} className="work wrap" id="work">
      <div className="section-head">
        <p className="label">Selected work</p>
        <p className="label dim">{String(WORK.length).padStart(2, '0')} projects</p>
      </div>

      <ul className={`work-list ${hover ? 'has-hover' : ''}`} onPointerLeave={() => setHover(null)}>
        {WORK.map((p, i) => {
          const isOpen = open === p.id;
          return (
            <li key={p.id} className={`work-row ${isOpen ? 'open' : ''} ${hover === p.id ? 'hovered' : ''}`}>
              <span className="rule" aria-hidden="true" />
              <button
                className="work-head"
                onClick={() => {
                  setOpen(isOpen ? null : p.id);
                  setHover(null);
                }}
                onPointerEnter={() => setHover(isOpen ? null : p.id)}
                aria-expanded={isOpen}
                aria-controls={`work-${p.id}`}
              >
                <span className="work-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="work-title">
                  <span className="work-title-inner">{p.title}</span>
                </span>
                <span className="work-role">{p.role}</span>
                <span className="work-year">{p.year}</span>
                <span className="work-toggle" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              <Details p={p} open={isOpen} />
            </li>
          );
        })}
        <li className="work-row last" aria-hidden="true">
          <span className="rule" />
        </li>
      </ul>

      <div className="other">
        <p className="label">Smaller builds</p>
        <ul>
          {OTHER_WORK.map((g) => (
            <li key={g.id}>
              <a href={g.github} target="_blank" rel="noreferrer">
                <span className="other-title">{g.title}</span>
                <span className="other-desc">{g.desc}</span>
                <span className="other-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div ref={card} className="work-card" aria-hidden="true">
        {hovered && (
          <>
            <strong>{hovered.headline.value}</strong>
            <span>{hovered.headline.label}</span>
            <em>Click to open</em>
          </>
        )}
      </div>
    </section>
  );
}
