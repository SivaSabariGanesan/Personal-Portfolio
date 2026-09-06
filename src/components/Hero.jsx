// src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import developerIllustration from '../assets/developer_illustration.jpg';
import { DotGrid } from './GeometricDecorations';

export default function Hero() {
  return (
    <section id="home" className="pt-8 pb-16 md:pt-14 md:pb-24">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">

          {/* Left Column: Headline & CTA */}
          <div className="order-2 md:order-1 flex flex-col items-start">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Siva is a <span className="text-primary">web designer</span> and{' '}
              <span className="text-primary">front-end developer</span>
            </h1>

            <p className="text-gray text-base leading-relaxed mb-8 max-w-md">
              He crafts responsive websites where technologies meet creativity
            </p>

            <Link to="/contacts" className="btn-primary">
              Contact me !!
            </Link>
          </div>

          {/* Right Column: Developer Graphic & Status Box */}
          <div className="order-1 md:order-2 flex flex-col items-center md:items-end relative">
            <div className="relative w-full max-w-[340px] sm:max-w-[400px]">
              
              {/* Background Geometric Decorations */}
              {/* Overlapping purple outline frame behind the image */}
              <div className="absolute -top-4 -left-4 w-32 h-32 border border-primary pointer-events-none z-0" />
              
              {/* Dot matrix on right */}
              <div className="absolute bottom-14 -right-4 z-20 pointer-events-none">
                <DotGrid rows={5} cols={5} />
              </div>

              {/* Developer Illustration */}
              <div className="relative z-10 border border-gray/40 overflow-hidden bg-bg">
                <img
                  src={developerIllustration}
                  alt="Siva Sabari Ganesan — Developer"
                  className="w-full h-auto object-cover object-center aspect-square"
                />
              </div>

              {/* Status Box (Under illustration) */}
              <div className="relative z-20 mt-[-1px] border border-gray bg-bg px-4 py-2 flex items-center gap-2.5 text-xs sm:text-sm text-gray">
                <span className="w-3 h-3 bg-primary inline-block flex-shrink-0" />
                <span>
                  Currently working on <strong className="text-white font-semibold">Portfolio</strong>
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
