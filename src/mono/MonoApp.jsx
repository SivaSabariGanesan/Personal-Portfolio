// src/mono/MonoApp.jsx
// Black-and-white portfolio. Lenis smooth scroll runs on GSAP's ticker so
// ScrollTrigger and Lenis share one clock.

import { useCallback, useEffect, useState } from 'react';
import { createSmoothScroll, ScrollTrigger } from './motion';
import Header from './components/Header';
import Cursor from './components/Cursor';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Work from './components/Work';
import Numbers from './components/Numbers';
import Stack from './components/Stack';
import Contact from './components/Contact';
import './mono.css';

export default function MonoApp() {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    const { lenis: instance, destroy } = createSmoothScroll();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Lenis is an external system
    setLenis(instance);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      destroy();
      setLenis(null);
    };
  }, []);

  const navTo = useCallback(
    (id) => {
      const target = id === 'top' ? 0 : `#${id}`;
      if (lenis) lenis.scrollTo(target, { duration: 1.6, offset: id === 'top' ? 0 : -20 });
      else if (id === 'top') window.scrollTo(0, 0);
      else document.getElementById(id)?.scrollIntoView();
    },
    [lenis]
  );

  return (
    <div className="mn">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Cursor />
      <Header lenis={lenis} onNav={navTo} />
      <main>
        <Hero lenis={lenis} />
        <Intro onNav={navTo} />
        <Work />
        <Numbers />
        <Stack />
      </main>
      <Contact onTop={() => navTo('top')} />
    </div>
  );
}
