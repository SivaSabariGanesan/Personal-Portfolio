// src/components/AboutSection.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CodeSnippetCard from './CodeSnippetCard';

export default function AboutSection() {
  return (
    <section id="about" className="py-10 md:py-14">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left: Bio & Narrative */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-white text-xl sm:text-2xl font-bold font-mono">
                <span className="text-gold mr-1">#</span>about
              </h2>
              <span className="text-muted text-xs sm:text-sm font-mono">
                A little more about me.
              </span>
            </div>

            <p className="text-gray text-sm sm:text-base leading-relaxed mb-6 font-sans">
              I'm a final-year Computer Science student who enjoys building web applications, exploring new technologies and solving meaningful problems. I love working on projects that combine clean design, solid architecture and real-world impact.
            </p>

            <p className="text-gray text-sm sm:text-base leading-relaxed mb-8 font-sans">
              From leading platform development forREC's Titanium Fest (13,000+ users) to developing scalable backends with Redis and PostgreSQL, I treat code as a craft.
            </p>

            <Link
              to="/about-me"
              className="btn-dark flex items-center gap-2 hover:border-gold hover:text-gold"
            >
              <span>Read more</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Right: Code Object Card */}
          <div className="lg:col-span-6 w-full">
            <CodeSnippetCard />
          </div>

        </div>
      </div>
    </section>
  );
}
