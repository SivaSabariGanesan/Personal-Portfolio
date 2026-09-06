// src/components/AboutSection.jsx
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroPortrait from '../assets/hero_portrait.jpg';

export default function AboutSection() {
  return (
    <section id="about-me" className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <h2 className="section-heading mb-8">#about-me</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left — Photo */}
          <div className="relative flex justify-center md:justify-start">
            {/* Decorations */}
            <div className="absolute -top-3 -left-3 w-full h-full border border-accent/20 rounded-2xl pointer-events-none" />
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent/50 rounded-tl-sm z-10" />
            <div className="absolute bottom-6 right-0 w-4 h-4 border-b-2 border-r-2 border-accent/30 rounded-br-sm z-10" />

            <img
              src={heroPortrait}
              alt="Siva Sabari Ganesan"
              className="w-56 md:w-64 rounded-2xl border border-border/50 object-cover"
              style={{ aspectRatio: '3/4' }}
            />
          </div>

          {/* Right — Bio */}
          <div>
            <h3 className="text-text font-bold text-xl md:text-2xl mb-4">
              Hey, I'm Siva! 👋
            </h3>

            <p className="text-muted text-sm leading-relaxed mb-4">
              I'm a final-year Computer Science student at Rajalakshmi Engineering College,
              Chennai, and a self-taught full-stack developer. I started my journey out of
              curiosity and fell in love with building scalable web applications that solve
              real problems.
            </p>

            <p className="text-muted text-sm leading-relaxed mb-6">
              I've built platforms that handled 13,000+ users, integrated real-time payment
              gateways, and developed WebSocket pipelines — all while pursuing my degree.
              I believe in shipping products that work, are clean, and make an impact.
            </p>

            <Link to="/about-me" className="btn-outline group">
              More about me
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
