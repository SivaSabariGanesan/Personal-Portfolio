// Hero: meta lines, dithered portrait that sharpens on load and coarsens on
// scroll, and a giant name marquee that follows scroll velocity.
import { useEffect, useRef } from 'react';
import { gsap, EASE, reducedMotion } from '../motion';
import { NAME } from '../data';
import portrait from '../../assets/hero_portrait.jpg';
import Dither from './Dither';

export default function Hero({ lenis }) {
  const root = useRef(null);
  const dither = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const reduced = reducedMotion();
    const ctx = gsap.context(() => {
      const px = { v: reduced ? 3 : 18 };
      const apply = () => dither.current?.setPixel(px.v);

      if (!reduced) {
        gsap
          .timeline({ defaults: { ease: EASE } })
          .from('.hero-meta .line-inner', { yPercent: 110, duration: 1.2, stagger: 0.08 }, 0.15)
          .from('.hero-portrait', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut' }, 0)
          .to(px, { v: 3, duration: 1.8, ease: 'power2.inOut', onUpdate: apply }, 0.4)
          .from('.hero-marquee', { yPercent: 40, opacity: 0, duration: 1.4 }, 0.3);

        // Scroll out: portrait coarsens and drifts, marquee slides away.
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
          })
          .to(px, { v: 14, ease: 'none', onUpdate: apply }, 0)
          .to('.hero-portrait', { yPercent: 18, ease: 'none' }, 0)
          .to('.hero-marquee', { yPercent: -60, ease: 'none' }, 0);
      }
    }, root);
    return () => ctx.revert();
  }, []);

  // Marquee: constant drift, sped up and flipped by scroll velocity.
  useEffect(() => {
    if (reducedMotion()) return;
    const loop = gsap.to(track.current, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
    loop.totalTime(loop.duration() * 500);
    if (!lenis) return () => loop.kill();
    let dir = 1;
    const onScroll = ({ velocity }) => {
      if (velocity) dir = velocity > 0 ? 1 : -1;
      gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(velocity) * 0.3, 8)), duration: 0.25, overwrite: true });
      gsap.to(loop, { timeScale: dir, duration: 1, delay: 0.25 });
    };
    lenis.on('scroll', onScroll);
    return () => {
      lenis.off('scroll', onScroll);
      loop.kill();
    };
  }, [lenis]);

  const word = (
    <span className="marquee-word">
      {NAME} <span className="marquee-dash">—</span>&nbsp;
    </span>
  );

  return (
    <section ref={root} className="hero" id="top">
      <div className="hero-grid wrap">
        <div className="hero-meta">
          <p>
            <span className="line-mask"><span className="line-inner">Full-stack developer</span></span>
            <span className="line-mask"><span className="line-inner">based in Chennai, India</span></span>
          </p>
          <p className="hero-status">
            <span className="line-mask">
              <span className="line-inner">
                <i className="dot" aria-hidden="true" /> Open to internships and freelance work
              </span>
            </span>
          </p>
        </div>
        <div className="hero-portrait">
          <Dither ref={dither} src={portrait} alt="Portrait of Siva Sabari Ganesan at a desk" initialPixel={18}
            crop={{ x: 0.1, y: 0.22, w: 0.72, h: 0.72 }}
            gamma={0.75}
          />
        </div>
      </div>

      <h1 className="hero-marquee" aria-label={NAME}>
        <span className="marquee-track" ref={track} aria-hidden="true">
          {word}
          {word}
          {word}
          {word}
        </span>
      </h1>
    </section>
  );
}
