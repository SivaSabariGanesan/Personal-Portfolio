// src/lib/animations.js
// Reusable GSAP animation presets for editorial motion design

import { gsap, ScrollTrigger } from './scroll';

const EASE_OUT = 'power3.out';
const EASE_EDITORIAL = 'power2.inOut';

// ─── Hero entrance sequence ───────────────────────────────
export function heroEntrance({ nav, label, titleLines, body, ctas, meta }) {
  const tl = gsap.timeline({ defaults: { ease: EASE_OUT } });

  if (nav) {
    tl.fromTo(nav,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 }
    );
  }
  if (label) {
    tl.fromTo(label,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55 },
      '-=0.3'
    );
  }
  if (titleLines && titleLines.length) {
    titleLines.forEach((line, i) => {
      tl.fromTo(line,
        { y: '105%' },
        { y: '0%', duration: 0.85, ease: EASE_OUT },
        i === 0 ? '-=0.2' : '-=0.65'
      );
    });
  }
  if (body) {
    tl.fromTo(body,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6 },
      '-=0.4'
    );
  }
  if (ctas) {
    tl.fromTo(ctas,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5 },
      '-=0.35'
    );
  }
  if (meta) {
    tl.fromTo(meta,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      '-=0.2'
    );
  }

  return tl;
}

// ─── Scroll reveal: element fades up when entering viewport ──
export function revealOnScroll(elements, options = {}) {
  const {
    y = 28,
    duration = 0.75,
    stagger = 0.1,
    delay = 0,
    start = 'top 88%',
  } = options;

  return gsap.fromTo(
    elements,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      delay,
      ease: EASE_OUT,
      scrollTrigger: {
        trigger: Array.isArray(elements) ? elements[0] : elements,
        start,
        once: true,
      },
    }
  );
}

// ─── Line-by-line text reveal ───────────────────────────────
export function lineReveal(inners, trigger, options = {}) {
  const { start = 'top 82%', stagger = 0.12, duration = 0.9 } = options;

  return gsap.fromTo(
    inners,
    { y: '105%' },
    {
      y: '0%',
      duration,
      stagger,
      ease: EASE_OUT,
      scrollTrigger: { trigger, start, once: true },
    }
  );
}

// ─── Image clip reveal (wipes in from left) ──────────────────
export function imageReveal(imageWrap, trigger, options = {}) {
  const { start = 'top 85%', duration = 1.1 } = options;

  return gsap.fromTo(
    imageWrap,
    { clipPath: 'inset(0 100% 0 0)' },
    {
      clipPath: 'inset(0 0% 0 0)',
      duration,
      ease: EASE_EDITORIAL,
      scrollTrigger: { trigger, start, once: true },
    }
  );
}

// ─── Image scale-in (scale slightly while revealing) ─────────
export function imageScaleReveal(imageEl, trigger, options = {}) {
  const { start = 'top 85%', duration = 1.3 } = options;

  const tl = gsap.timeline({
    scrollTrigger: { trigger, start, once: true },
  });

  tl.fromTo(trigger,
    { clipPath: 'inset(0 100% 0 0)' },
    { clipPath: 'inset(0 0% 0 0)', duration: duration * 0.9, ease: EASE_EDITORIAL }
  );
  tl.fromTo(imageEl,
    { scale: 1.08 },
    { scale: 1, duration, ease: EASE_OUT },
    0
  );

  return tl;
}

// ─── Parallax on scroll ───────────────────────────────────────
export function parallax(element, { yPercent = 15, start = 'top bottom', end = 'bottom top' } = {}) {
  return gsap.fromTo(
    element,
    { yPercent: -yPercent },
    {
      yPercent,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start,
        end,
        scrub: true,
      },
    }
  );
}

// ─── Fade + slight translate on scroll ───────────────────────
export function fadeSlide(elements, trigger, options = {}) {
  const { x = 0, y = 20, duration = 0.7, stagger = 0.08, start = 'top 85%' } = options;

  return gsap.fromTo(
    elements,
    { x, y, opacity: 0 },
    {
      x: 0, y: 0, opacity: 1, duration, stagger,
      ease: EASE_OUT,
      scrollTrigger: { trigger, start, once: true },
    }
  );
}

// ─── Horizontal scroll line (section counter, etc.) ──────────
export function revealFade(elements, trigger, options = {}) {
  const { duration = 0.7, stagger = 0.1, start = 'top 88%' } = options;

  return gsap.fromTo(
    elements,
    { opacity: 0 },
    {
      opacity: 1, duration, stagger,
      ease: 'power2.out',
      scrollTrigger: { trigger, start, once: true },
    }
  );
}

// ─── Project entry number counter line animate ───────────────
export function lineGrow(lineEl, trigger) {
  return gsap.fromTo(
    lineEl,
    { scaleX: 0 },
    {
      scaleX: 1,
      duration: 1.0,
      ease: EASE_EDITORIAL,
      transformOrigin: 'left',
      scrollTrigger: { trigger, start: 'top 85%', once: true },
    }
  );
}
