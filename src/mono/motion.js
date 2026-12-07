// src/mono/motion.js
// Lenis on GSAP's ticker, plus the shared reveal helpers.

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const EASE = 'expo.out';

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createSmoothScroll() {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !reducedMotion(),
  });
  const raf = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  lenis.on('scroll', ScrollTrigger.update);
  return {
    lenis,
    destroy() {
      gsap.ticker.remove(raf);
      lenis.destroy();
    },
  };
}

/**
 * Split an element into masked lines and slide each line up from below its mask.
 * Call inside a gsap.context / matchMedia so it reverts with the component.
 */
export function revealLines(el, { trigger = el, start = 'top 85%', delay = 0, stagger = 0.08 } = {}) {
  const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'line' });
  gsap.from(split.lines, {
    yPercent: 110,
    duration: 1.2,
    ease: EASE,
    stagger,
    delay,
    scrollTrigger: trigger ? { trigger, start } : undefined,
  });
  return split;
}

export { gsap, ScrollTrigger, SplitText };
