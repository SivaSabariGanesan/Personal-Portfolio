// Contact + footer.
import { useEffect, useRef } from 'react';
import { gsap, revealLines } from '../motion';
import { EMAIL, PHONE, LINKS } from '../data';
import Magnetic from './Magnetic';
import { useChennaiTime } from '../useChennaiTime';

export default function Contact({ onTop }) {
  const root = useRef(null);
  const time = useChennaiTime();

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      revealLines(root.current.querySelector('.contact-title'), { stagger: 0.1 });
      gsap.from('.contact .rule', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.4,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: '.contact .rule', start: 'top 92%' },
      });
      gsap.from('.contact-btn', {
        scale: 0,
        duration: 1.2,
        ease: 'elastic.out(1, 0.6)',
        scrollTrigger: { trigger: '.contact .rule', start: 'top 85%' },
      });
    });
    return () => mm.revert();
  }, []);

  const socials = LINKS.filter((l) => l.id === 'github' || l.id === 'linkedin');

  return (
    <footer ref={root} className="contact" id="contact">
      <div className="wrap">
        <p className="label">Contact</p>
        <h2 className="contact-title">Have something in mind? Let&rsquo;s build it.</h2>

        <div className="contact-rule-row">
          <span className="rule" aria-hidden="true" />
          <Magnetic className="contact-btn" strength={0.45}>
            <a className="round-btn round-btn-lg" href={EMAIL.url}>
              Email me
            </a>
          </Magnetic>
        </div>

        <div className="pills">
          <a className="pill" href={EMAIL.url}>
            {EMAIL.username}
          </a>
          <a className="pill" href={PHONE.url}>
            {PHONE.username}
          </a>
        </div>

        <div className="foot">
          <div>
            <p className="label dim">Version</p>
            <p>2026 Edition</p>
          </div>
          <div>
            <p className="label dim">Local time</p>
            <p>{time} IST</p>
          </div>
          <div className="foot-socials">
            <p className="label dim">Socials</p>
            <p>
              {socials.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer">
                  {s.name}
                </a>
              ))}
              <button onClick={onTop}>Back to top ↑</button>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
