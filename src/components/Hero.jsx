// src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import heroPortrait from '../assets/hero_portrait.jpg';
import { DotGrid } from './GeometricDecorations';
import { ArrowRight, Code2, Users, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-6 pb-12 md:pt-10 md:pb-16 lg:py-16 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-accent-purple text-xs font-mono mb-4">
              <Sparkles size={12} className="text-accent" />
              <span>Full-Stack &amp; Front-End Developer</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-tight mb-5 tracking-tight font-sans">
              Siva crafts <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent-purple to-accent">scalable web apps</span> where performance meets design
            </h1>

            <p className="text-gray text-sm sm:text-base leading-relaxed mb-6 max-w-xl font-sans">
              Final-year CS student and engineer based in Chennai, India. Experienced in architecting production platforms for 13,000+ users, building real-time payment pipelines, and competing in 14+ national hackathons.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Link to="/contacts" className="btn-primary">
                <span>Contact me !!</span>
                <ArrowRight size={15} />
              </Link>
              <Link to="/projects" className="btn-secondary">
                <span>View Projects</span>
              </Link>
            </div>

            {/* Quick Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/80 w-full max-w-lg">
              <div>
                <div className="text-lg sm:text-xl font-bold text-white font-mono">13,000+</div>
                <div className="text-xs text-muted">Users Served</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-white font-mono">14+</div>
                <div className="text-xs text-muted">Hackathons</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold text-white font-mono">Full Stack</div>
                <div className="text-xs text-muted">React &amp; Django</div>
              </div>
            </div>
          </div>

          {/* Right Column: Authentic Developer Portrait & Live Status */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[390px]">

              {/* Decorative Subtle Dot Grid */}
              <div className="absolute -top-4 -right-4 z-0 pointer-events-none opacity-40 hidden sm:block">
                <DotGrid rows={5} cols={5} />
              </div>
              <div className="absolute -bottom-4 -left-4 z-0 pointer-events-none opacity-40 hidden sm:block">
                <DotGrid rows={4} cols={4} />
              </div>

              {/* Real Portrait Container */}
              <div className="relative z-10 rounded-xl overflow-hidden border border-border-light/80 bg-card shadow-2xl group">
                <div className="relative aspect-[4/5] sm:aspect-[4/5] overflow-hidden">
                  <img
                    src={heroPortrait}
                    alt="Siva Sabari Ganesan at work"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle Gradient Overlay at bottom of photo for seamless status integration */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent opacity-80" />
                </div>

                {/* Status Box */}
                <div className="p-3.5 border-t border-border/80 bg-bg-card flex items-center gap-3">
                  <div className="relative flex h-2.5 w-2.5 flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </div>
                  <div className="text-xs text-gray truncate font-mono">
                    Currently working on <strong className="text-white font-semibold">Web Platforms</strong>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
