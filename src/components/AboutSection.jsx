// src/components/AboutSection.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import developerIllustration from '../assets/developer_illustration.jpg';
import { DotGrid } from './GeometricDecorations';

export default function AboutSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
      {/* Left side: Bio text */}
      <div className="md:col-span-7 flex flex-col items-start">
        <h3 className="text-gray text-base md:text-lg mb-6">
          Hello, i'm Siva!
        </h3>

        <p className="text-gray text-sm md:text-base leading-relaxed mb-4">
          I'm a self-taught full-stack and front-end developer based in Chennai, India.
          I can develop responsive websites from scratch and raise them into modern
          user-friendly web experiences.
        </p>

        <p className="text-gray text-sm md:text-base leading-relaxed mb-8">
          Transforming my creativity and knowledge into websites has been my passion
          for years. I have been helping various projects and clients establish their
          presence online. I always strive to learn about the newest technologies and frameworks.
        </p>

        <Link to="/about-me" className="btn-primary">
          Read more -&gt;
        </Link>
      </div>

      {/* Right side: Developer Illustration with geometric art */}
      <div className="md:col-span-5 flex justify-center md:justify-end relative">
        <div className="relative w-full max-w-[280px] sm:max-w-[320px]">
          {/* Dot matrix on top left */}
          <div className="absolute -top-4 -left-4 z-20 pointer-events-none">
            <DotGrid rows={5} cols={5} />
          </div>

          {/* Overlapping purple square frame */}
          <div className="absolute -bottom-4 -right-4 w-28 h-28 border border-primary pointer-events-none z-0" />

          {/* Illustration Container */}
          <div className="relative z-10 border border-gray overflow-hidden bg-bg">
            <img
              src={developerIllustration}
              alt="Siva Sabari Ganesan"
              className="w-full h-auto object-cover object-center aspect-square"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
