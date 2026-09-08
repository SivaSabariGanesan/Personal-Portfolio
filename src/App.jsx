// src/App.jsx
// Root app — initializes Lenis smooth scroll, sets window.__lenis for components
// Custom liquid magnetic cursor mounted globally

import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { initLenis, destroyLenis } from './lib/scroll';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Home from './pages/Home';
import Projects from './pages/Projects';
import AboutMe from './pages/AboutMe';
import Contacts from './pages/Contacts';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function LenisProvider({ children }) {
  useEffect(() => {
    const lenis = initLenis();
    window.__lenis = lenis;

    return () => {
      destroyLenis();
      delete window.__lenis;
    };
  }, []);

  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <LenisProvider>
        <ScrollToTop />
        <CustomCursor />
        <div
          className="min-h-screen flex flex-col relative overflow-x-hidden selection:bg-steel/20 selection:text-graphite"
          style={{ background: 'var(--color-bg)', color: 'var(--color-charcoal)' }}
        >
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/"          element={<Home />} />
              <Route path="/projects"  element={<Projects />} />
              <Route path="/about-me"  element={<AboutMe />} />
              <Route path="/contacts"  element={<Contacts />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </LenisProvider>
    </BrowserRouter>
  );
}
