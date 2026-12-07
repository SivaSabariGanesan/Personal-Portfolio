// Statement + about paragraph, revealed line by line.
import { useEffect, useRef } from 'react';
import { gsap, revealLines } from '../motion';
import { INTRO, ABOUT } from '../data';
import Magnetic from './Magnetic';

export default function Intro({ onNav }) {
  const root = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      revealLines(root.current.querySelector('.intro-statement'));
      revealLines(root.current.querySelector('.intro-about'), { stagger: 0.05 });
      gsap.from('.intro .rule', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.4,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: '.intro .rule', start: 'top 90%' },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="intro wrap" id="about">
      <span className="rule" aria-hidden="true" />
      <div className="intro-grid">
        <p className="label">About</p>
        <div>
          <h2 className="intro-statement">{INTRO}</h2>
          <div className="intro-row">
            <p className="intro-about">{ABOUT}</p>
            <Magnetic>
              <button className="round-btn" onClick={() => onNav('contact')}>
                Get in touch
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
