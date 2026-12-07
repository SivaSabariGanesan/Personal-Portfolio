// Top bar: name, section links, Chennai time. Hides on scroll down, returns on scroll up.
import { useEffect, useRef } from 'react';
import { gsap } from '../motion';
import { NAME } from '../data';
import { useChennaiTime } from '../useChennaiTime';

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ lenis, onNav }) {
  const ref = useRef(null);
  const time = useChennaiTime();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current.children, { yPercent: -120, opacity: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out', delay: 0.2 });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!lenis) return;
    let hidden = false;
    const onScroll = ({ scroll, direction }) => {
      const hide = scroll > 200 && direction === 1;
      if (hide !== hidden) {
        hidden = hide;
        gsap.to(ref.current, { yPercent: hide ? -110 : 0, duration: 0.6, ease: 'expo.out' });
      }
    };
    lenis.on('scroll', onScroll);
    return () => lenis.off('scroll', onScroll);
  }, [lenis]);

  return (
    <header ref={ref} className="header">
      <button className="header-name" onClick={() => onNav('top')}>
        © {NAME}
      </button>
      <nav className="header-nav" aria-label="Sections">
        {NAV.map((n) => (
          <button key={n.id} onClick={() => onNav(n.id)}>
            {n.label}
          </button>
        ))}
      </nav>
      <span className="header-time">Chennai {time}</span>
    </header>
  );
}
