// Small white dot with mix-blend-mode: difference, so it inverts whatever it
// passes over. Grows on links and buttons. Fine pointers only.
import { useEffect, useRef } from 'react';
import { gsap } from '../motion';

export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = ref.current;
    el.style.display = 'block';
    const xTo = gsap.quickTo(el, 'x', { duration: 0.25, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.25, ease: 'power3' });
    const move = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e) => {
      const t = e.target;
      const onRow = t.closest('.work-head');
      const onLink = !onRow && t.closest('a, button');
      gsap.to(el, { scale: onRow ? 0 : onLink ? 4 : 1, duration: 0.35, ease: 'power3.out' });
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
    };
  }, []);

  return <div ref={ref} className="cursor" aria-hidden="true" />;
}
