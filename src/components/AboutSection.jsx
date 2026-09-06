// src/components/AboutSection.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import heroPortrait from '../assets/hero_portrait.jpg';
import { DotGrid } from './GeometricDecorations';
import { ArrowRight, Terminal, Award, MapPin } from 'lucide-react';

export default function AboutSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left side: Bio text */}
      <div className="lg:col-span-7 flex flex-col items-start">
        <div className="inline-flex items-center gap-1.5 text-xs text-accent font-mono mb-3">
          <Terminal size={14} />
          <span>who-am-i.md</span>
        </div>

        <h3 className="text-white text-xl sm:text-2xl font-bold mb-4 font-mono">
          Hello, I'm <span className="text-primary">Siva</span>!
        </h3>

        <p className="text-gray text-sm sm:text-base leading-relaxed mb-4 font-sans">
          I'm a final-year Computer Science Engineering student and full-stack developer based in Chennai, India. I specialize in building end-to-end web platforms with React, Next.js, Django, and modern cloud deployment architectures.
        </p>

        <p className="text-gray text-sm sm:text-base leading-relaxed mb-6 font-sans">
          From heading the website engineering for REC's flagship symposium (serving 13,000+ registered attendees) to winning collegiate hackathons, I enjoy architecting systems that solve real problems with high reliability.
        </p>

        <div className="flex flex-wrap items-center gap-4 mb-8">
          <Link to="/about-me" className="btn-primary">
            <span>Read more about me</span>
            <ArrowRight size={14} />
          </Link>
          <div className="flex items-center gap-2 text-xs text-muted font-mono">
            <MapPin size={13} className="text-accent" />
            <span>Chennai, India</span>
          </div>
        </div>
      </div>

      {/* Right side: Developer Photo with sleek frame */}
      <div className="lg:col-span-5 flex justify-center lg:justify-end">
        <div className="relative w-full max-w-[280px] sm:max-w-[320px]">
          {/* Dot matrix on top right */}
          <div className="absolute -top-3 -right-3 z-0 pointer-events-none opacity-40">
            <DotGrid rows={4} cols={4} />
          </div>

          {/* Photo Container */}
          <div className="relative z-10 rounded-lg overflow-hidden border border-border/80 bg-card shadow-xl group">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={heroPortrait}
                alt="Siva Sabari Ganesan"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-3 border-t border-border/70 bg-card-dark flex items-center justify-between text-xs text-gray font-mono">
              <span>Siva Sabari Ganesan</span>
              <span className="text-accent">REC '27</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
