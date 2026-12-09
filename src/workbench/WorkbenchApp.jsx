// src/workbench/WorkbenchApp.jsx
// Butter / ink / neon pixel portfolio. Content comes from the shared data files.

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createSmoothScroll, gsap, reducedMotion, ScrollTrigger } from '../mono/motion';
import { ABOUT, EMAIL, EXPERIENCE, INTRO, LINKS, NUMBERS, OTHER_WORK, SKILLS, WORK } from '../mono/data';
import { useChennaiTime } from '../mono/useChennaiTime';
import Portrait from './Portrait';
import ProjectArt from './ProjectArt';
import Contact from './Contact';
import './workbench.css';

const NAV = ['About', 'Skills', 'Work', 'Experience', 'Contact'];
const LEAD = 'I build for the moment everyone shows up at once: the fest sign-up, the hostel booking window, the payment queue.';
const BAND_TECH = ['React', 'Next.js', 'Django', 'FastAPI', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'];
const BAND_LINE = ['Break it', 'Fix it', 'Ship it', 'Sleep later'];
// a project's own repo, not just the GitHub profile every card falls back to
const PROFILE = LINKS.find((l) => l.id === 'github').url;
const hasRepo = (w) => w.links.github && w.links.github !== PROFILE;
const KEYS = SKILLS.flatMap((c, cat) => c.items.map((name) => ({ name, cat })));

function Boot({ onDone }) {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const n = { v: 0 };
      const count = ref.current.querySelector('b');
      const show = () => {
        count.textContent = Math.round(n.v);
      };
      gsap
        .timeline({ onComplete: onDone })
        .to(n, { v: 100, duration: 0.8, ease: 'steps(12)', onUpdate: show })
        .set('.boot-ui', { autoAlpha: 0 })
        .to('i', { opacity: 0, duration: 0.01, stagger: { amount: 0.45, from: 'random' } });
    }, ref);
    return () => ctx.revert();
  }, [onDone]);
  return (
    <div className="boot" ref={ref} aria-hidden="true">
      {Array.from({ length: 96 }, (_, i) => <i key={i} />)}
      <p className="boot-ui px"><b>0</b>%</p>
    </div>
  );
}

function Nav({ active }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header
      className={`nav ${active !== 'top' ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <div className="nav-in wrap">
        <a className="logo px" href="#top" onClick={close}>&lt;Siva/SG&gt;</a>
        <nav className="nav-links px" aria-label="Primary">
          {NAV.map((n) => {
            const id = n.toLowerCase();
            return <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={close}>{n}</a>;
          })}
        </nav>
        <a className="btn btn-ink btn-sm" href={EMAIL.url}>Email me</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
    </header>
  );
}

function Band({ items, className, mark }) {
  const run = [...items, ...items, ...items];
  return (
    <div className={`band px ${className}`}>
      <div className="band-track">
        {[0, 1].map((k) => (
          <div key={k}>{run.map((t, i) => <span key={i}>{t}<b>{mark}</b></span>)}</div>
        ))}
      </div>
    </div>
  );
}

function Hero({ calm, anchor }) {
  const time = useChennaiTime();
  return (
    <section className="hero wrap" id="top" data-section>
      <div className="hero-copy">
        <p className="hi" data-in><span>Hi, I'm</span><i aria-hidden="true" /></p>
        <h1 aria-label="Siva Sabari Ganesan">
          <span className="name px" aria-hidden="true">{[...'SIVA'].map((c, i) => <span key={i}>{c}</span>)}</span>
          <span className="tape" aria-hidden="true">Sabari Ganesan</span>
        </h1>
        <p className="statement" data-in>{INTRO}</p>
        <p className="cta" data-in>
          <a className="btn btn-ink" href="#work">See my work</a>
          <a className="btn btn-line" href="#contact">Let's talk</a>
        </p>
        <p className="where" data-in>Full-stack developer in Chennai, India</p>
      </div>
      <div className="hero-visual">
        <div className="portrait" data-in>
          <Portrait calm={calm} />
          <div className="win-foot"><span>Chennai</span><span>IST {time}</span></div>
          <p className="sticker px">Design<br />Build<br />Keep it up</p>
        </div>
        <div className="kb-hero" ref={anchor} aria-hidden="true" />
      </div>
    </section>
  );
}

function Skills({ dock, lit, onLit }) {
  return (
    <section id="skills" className="skills wrap" data-section data-dark>
      <div>
        <p className="label"><span>[02]</span> Skills</p>
        <h2 className="title">What I work with</h2>
        <ul className="skill-list">
          {SKILLS.map((c, i) => (
            <li key={c.label} className={lit?.cat === i ? 'is-lit' : ''} onPointerEnter={() => onLit({ cat: i })} onPointerLeave={() => onLit(null)}>
              <h3 className="px">{c.label} <sup>×{c.items.length}</sup></h3>
              <div className="tags">
                {c.items.map((s) => (
                  <span key={s} className={lit?.name === s ? 'on' : ''} onPointerEnter={() => onLit({ cat: i, name: s })} onPointerLeave={() => onLit({ cat: i })}>{s}</span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="dock-col" aria-hidden="true">
        <div className="dock" ref={dock}><small>{KEYS.length} keys. Hover one.</small></div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="work" data-section>
      <div className="work-track">
        <div className="work-intro">
          <p className="label"><span>[03]</span> Work</p>
          <h2 className="title">Things people actually used</h2>
        </div>
        {WORK.map((w) => (
          <article className="card" key={w.id}>
            <ProjectArt id={w.id} />
            <div className="card-body">
              <p className="card-meta">{w.role}, {w.year}</p>
              <h3 className="px">{w.title}</h3>
              <p>{w.summary}</p>
              <p className="result"><b className="px">{w.headline.value}</b> {w.headline.label}</p>
              <div className="tags">{w.tags.map((t) => <span key={t}>{t}</span>)}</div>
              {(w.links.live || hasRepo(w)) && (
                <p className="card-links">
                  {w.links.live && <a className="btn btn-ink btn-sm" href={w.links.live} target="_blank" rel="noreferrer">Visit the site</a>}
                  {hasRepo(w) && <a className="btn btn-line btn-sm" href={w.links.github} target="_blank" rel="noreferrer">View the code</a>}
                </p>
              )}
            </div>
          </article>
        ))}
        <article className="card card-ink">
          <div className="card-body">
            <h3 className="px">Smaller builds</h3>
            <ul>
              {OTHER_WORK.map((o) => {
                const href = o.live || (o.github !== PROFILE && o.github);
                return (
                  <li key={o.id}>
                    {href ? <a href={href} target="_blank" rel="noreferrer"><b>{o.title} ↗</b></a> : <b>{o.title}</b>}
                    {o.desc}
                  </li>
                );
              })}
            </ul>
            <a className="btn btn-neon btn-sm" href={LINKS.find((l) => l.id === 'github').url} target="_blank" rel="noreferrer">More on GitHub</a>
          </div>
        </article>
      </div>
      <div className="work-bar" aria-hidden="true"><i /></div>
    </section>
  );
}

// scroll-driven motion, built top to bottom so the pin spacing adds up
function buildMotion(root) {
  gsap.from('[data-in]', { y: 40, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.6)', stagger: 0.07, delay: 1 });
  gsap.from('.name span', { yPercent: 60, autoAlpha: 0, duration: 0.6, ease: 'back.out(2)', stagger: 0.07, delay: 1, clearProps: 'all' });
  gsap.from('.tape', { scaleX: 0, transformOrigin: 'left', duration: 0.5, ease: 'steps(8)', delay: 1.4 });
  gsap.fromTo('.lead span', { opacity: 0.15 }, {
    opacity: 1, stagger: 0.1, ease: 'none',
    scrollTrigger: { trigger: '.lead', start: 'top 75%', end: 'bottom 45%', scrub: true },
  });
  gsap.from('.stats li', { y: 60, autoAlpha: 0, stagger: 0.08, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.stats', start: 'top 85%' } });

  gsap.matchMedia().add('(min-width: 900px) and (min-height: 680px)', () => {
    const work = root.querySelector('.work');
    const track = work.querySelector('.work-track');
    const far = () => Math.max(0, track.scrollWidth - work.clientWidth);
    // after the last card arrives, stay pinned a little longer so it can be read
    const hold = () => window.innerHeight * 0.5;
    work.classList.add('is-pinned');
    // the pin runs past the slide by `hold`; created first so the slide measures after it
    ScrollTrigger.create({
      trigger: work,
      start: 'top top',
      end: () => `+=${far() + hold()}`,
      pin: true,
      invalidateOnRefresh: true,
    });
    const tween = gsap.to(track, {
      x: () => -far(),
      ease: 'none',
      scrollTrigger: {
        trigger: work,
        start: 'top top',
        end: () => `+=${far()}`,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (s) => gsap.set('.work-bar i', { scaleX: s.progress }),
      },
    });

    // content above (photo, fonts, the 3D keyboard) can change height after
    // the first measure, which would leave the pin ending early: re-measure
    // whenever the page above the slider or the track itself changes size
    let raf = 0;
    let last = '';
    const ro = new ResizeObserver(() => {
      const key = `${work.parentElement.offsetTop}:${track.scrollWidth}:${work.clientWidth}`;
      if (key === last) return;
      last = key;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    root.querySelectorAll('main > section, main > .bands').forEach((el) => ro.observe(el));
    ro.observe(track);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    // tabbing to an off-screen card moves the page instead of the clipped track
    const onFocus = (e) => {
      work.scrollLeft = 0;
      const card = e.target.closest('.card');
      if (!card || !e.target.matches(':focus-visible')) return;
      const x = Math.min(far(), Math.max(0, card.offsetLeft - 80));
      window.scrollTo(0, tween.scrollTrigger.start + x);
    };
    work.addEventListener('focusin', onFocus);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('load', onLoad);
      work.classList.remove('is-pinned');
      work.removeEventListener('focusin', onFocus);
    };
  });

  gsap.from('.rail i', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.jobs', start: 'top 60%', end: 'bottom 60%', scrub: true } });
  gsap.utils.toArray('[data-reveal]').forEach((el) =>
    gsap.from(el, { y: 50, autoAlpha: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
  );
}

export default function WorkbenchApp() {
  const [calm] = useState(reducedMotion);
  const [booting, setBooting] = useState(!calm);
  const [active, setActive] = useState('top');
  const [lit, setLit] = useState(null);
  const root = useRef(null);
  const canvas = useRef(null);
  const tip = useRef(null);
  const heroSpot = useRef(null);
  const dockSpot = useRef(null);
  const footSpot = useRef(null);
  const keyboard = useRef(null);
  const endBoot = useCallback(() => setBooting(false), []);

  useLayoutEffect(() => {
    if (calm) return undefined;
    const ctx = gsap.context(() => buildMotion(root.current), root);
    return () => ctx.revert();
  }, [calm]);

  // smooth scroll, in-page links, dark sections, active nav item
  useEffect(() => {
    const { lenis, destroy } = createSmoothScroll();
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      e.preventDefault();
      window.history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`);
      lenis.scrollTo(id === 'top' ? 0 : `#${id}`, calm ? { immediate: true } : { duration: 1.4 });
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          if (e.target.id) setActive(e.target.id);
          document.body.classList.toggle('is-dark', 'dark' in e.target.dataset);
        }
      },
      { rootMargin: '-45% 0px -54% 0px' }
    );
    root.current.querySelectorAll('[data-section]').forEach((s) => io.observe(s));
    document.addEventListener('click', onClick);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => {
      io.disconnect();
      document.removeEventListener('click', onClick);
      document.body.classList.remove('is-dark');
      destroy();
    };
  }, [calm]);

  // the keyboard is decoration: load it late, and carry on if WebGL is missing
  useEffect(() => {
    let dead = false;
    Promise.all([import('./keyboard'), document.fonts.load('80px "Jersey 25"').catch(() => {})])
      .then(([{ createKeyboard }]) => {
        if (dead) return;
        keyboard.current = createKeyboard({
          canvas: canvas.current,
          skills: KEYS,
          calm,
          anchors: { hero: heroSpot.current, dock: dockSpot.current, foot: footSpot.current },
          onHover: (skill) => {
            setLit(skill);
            if (!tip.current) return;
            tip.current.textContent = skill?.name ?? '';
            tip.current.classList.toggle('is-on', !!skill);
          },
        });
      })
      .catch((err) => console.warn('3D keyboard unavailable:', err.message));
    const onMove = (e) => {
      tip.current.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 18}px)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      dead = true;
      window.removeEventListener('pointermove', onMove);
      keyboard.current?.destroy();
      keyboard.current = null;
    };
  }, [calm]);

  const lightFromList = (next) => {
    setLit(next);
    keyboard.current?.highlight(next);
  };

  return (
    <div className="wb" ref={root}>
      <a className="skip" href="#work">Skip to work</a>
      {booting && <Boot onDone={endBoot} />}
      <div className="grid-bg" aria-hidden="true" />
      <canvas className="scene" ref={canvas} aria-hidden="true" />
      <div className="tip" ref={tip} aria-hidden="true" />
      <Nav active={active} />
      <main>
        <Hero calm={calm} anchor={heroSpot} />
        <div className="bands" aria-hidden="true">
          <Band className="band-neon" items={BAND_LINE} mark="■" />
          <Band className="band-ink" items={BAND_TECH} mark="✦" />
        </div>

        <section id="about" className="about wrap" data-section>
          <p className="label"><span>[01]</span> About</p>
          <h2 className="lead">{LEAD.split(' ').map((w, i) => <span key={i}>{w} </span>)}</h2>
          <p className="bio" data-reveal>{ABOUT}</p>
          <ul className="stats">
            {NUMBERS.map((n, i) => (
              <li key={n.label} className={i === 0 ? 'hot' : ''}>
                <b className="px">{n.prefix}{n.value.toLocaleString('en-IN')}{n.suffix}</b>
                {n.label}
              </li>
            ))}
          </ul>
        </section>

        <Skills dock={dockSpot} lit={lit} onLit={lightFromList} />
        <Work />

        <section id="experience" className="exp wrap" data-section data-dark>
          <div className="exp-head">
            <p className="label"><span>[04]</span> Experience</p>
            <h2 className="title">Where I've been</h2>
          </div>
          <div className="jobs">
            <div className="rail" aria-hidden="true"><i /></div>
            {EXPERIENCE.map((j) => (
              <article key={`${j.role}-${j.org}`} className="panel" data-reveal>
                <p className="years">{j.years}</p>
                <h3 className="px">{j.role}</h3>
                <p className="org">{j.org}</p>
                <p>{j.detail}</p>
                {j.points && <ul className="job-points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                {j.tags && <div className="tags">{j.tags.map((t) => <span key={t}>{t}</span>)}</div>}
              </article>
            ))}
          </div>
        </section>

        <Contact />
      </main>
      <footer className="foot wrap" data-section data-dark>
        <p className="slogan px">Break it.<br />Fix it.<br /><em>Ship it.</em></p>
        <div className="kb-foot" ref={footSpot} aria-hidden="true" />
        <div className="foot-row">
          <span>© {new Date().getFullYear()} Siva Sabari Ganesan</span>
          {LINKS.filter((l) => l.id !== 'phone').map((l) => <a key={l.id} href={l.url}>{l.name}</a>)}
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
