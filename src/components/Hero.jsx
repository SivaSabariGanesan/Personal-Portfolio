// src/components/Hero.jsx
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroPortrait from '../assets/hero_portrait.jpg';
import StatusBadge from './StatusBadge';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-56px)] flex items-center py-12 md:py-20 overflow-hidden"
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #A786EA 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Geometric lines (desktop) */}
      <div className="hidden md:block absolute top-16 right-[40%] w-16 h-16 border border-border/25 rounded-sm rotate-12 pointer-events-none" />
      <div className="hidden md:block absolute bottom-24 left-8 w-8 h-8 border border-accent/20 rounded-sm rotate-6 pointer-events-none" />
      <div className="hidden md:block absolute top-1/3 left-16 w-px h-32 bg-gradient-to-b from-transparent via-border/30 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* Left — Text Content */}
          <div className="order-2 md:order-1 animate-fade-in">
            {/* Terminal greeting */}
            <p className="text-accent/80 text-sm mb-5 font-mono tracking-wide">
              &lt; hello, world! /&gt;
            </p>

            {/* Main headline */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5 text-text">
              Siva is a{' '}
              <span className="text-accent">full-stack developer</span>
              {' '}and{' '}
              <span className="text-accent">front-end engineer</span>.
            </h1>

            {/* Supporting text */}
            <p className="text-muted text-sm md:text-base leading-relaxed mb-6 max-w-md">
              Final-year CS student at Rajalakshmi Engineering College, Chennai —
              building clean, scalable web applications with real-world impact.
            </p>

            {/* Status Badge */}
            <StatusBadge />

            {/* CTA */}
            <div className="flex flex-wrap gap-3 mt-6">
              <Link to="/contacts" className="btn-outline group">
                Contact me
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/projects" className="btn-ghost">
                View projects →
              </Link>
            </div>
          </div>

          {/* Right — Portrait */}
          <div className="order-1 md:order-2 relative flex justify-center md:justify-end animate-fade-in">
            {/* Geometric decoration */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-accent/15 rounded-2xl pointer-events-none" />
            <div className="absolute -top-2 -left-2 w-full h-full border border-border/30 rounded-2xl pointer-events-none" />

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-accent/60 rounded-tl-sm z-10" />
            <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-accent/40 rounded-tr-sm z-10" />
            <div className="absolute bottom-10 left-0 w-5 h-5 border-b-2 border-l-2 border-accent/40 rounded-bl-sm z-10" />
            <div className="absolute bottom-10 right-0 w-5 h-5 border-b-2 border-r-2 border-accent/30 rounded-br-sm z-10" />

            {/* Portrait Image */}
            <div className="relative w-64 md:w-72 lg:w-80">
              <img
                src={heroPortrait}
                alt="Siva Sabari Ganesan — Full Stack Developer"
                className="w-full rounded-2xl border border-border/50 object-cover"
                style={{ aspectRatio: '3/4' }}
              />
              {/* Dark overlay gradient at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bg/80 to-transparent rounded-b-2xl" />

              {/* Location label */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-card/90 border border-border/60 rounded-full px-3 py-1.5 text-xs text-muted whitespace-nowrap">
                <MapPin size={10} className="text-accent" />
                <span>// Chennai, India</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
