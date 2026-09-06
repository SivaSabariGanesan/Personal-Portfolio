// src/components/AboutSection.jsx
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 border-b border-[#292C33]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="code-label text-[#6F737D] mb-1.5">005 — IDENTITY</div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E8E8EA] font-sans">
            <span className="text-[#9B8AFB] font-mono mr-1.5">#</span>about
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A4AD] mt-1 font-sans">
            Background, habits, and how I approach engineering.
          </p>
        </div>

        {/* 2-Column: Left Biography + Right Code Object */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left: Conversational Biography */}
          <div className="lg:col-span-7 flex flex-col gap-4 text-sm sm:text-base text-[#A1A4AD] leading-relaxed font-sans">
            <p>
              I'm a final-year Computer Science student based in Chennai, India.
              I like building things that solve actual problems. Most of my time goes into
              web applications, APIs, and figuring out how to make systems work properly.
            </p>
            <p>
              I care a lot about software that feels fast, stays stable, and doesn't get in the user's way.
              Over the last few years, I've designed and delivered platforms that handled tens of thousands
              of users, built real-time socket services, and worked across the entire stack from database schema
              design to responsive UI components.
            </p>
            <p>
              When I'm not writing code, I'm usually reading technical postmortems, tinkering with self-hosted
              developer tooling, or competing in hackathons to test new ideas under strict deadlines.
            </p>

            {/* Authentic GitHub Callout Card (No fake heatmap) */}
            <div className="mt-4 p-4 rounded-lg border border-[#292C33] bg-[#14161A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-[#E8E8EA] font-semibold">GitHub Activity</div>
                <div className="text-xs text-[#6F737D] mt-0.5">Explore open-source commits, repositories, and experiments.</div>
              </div>
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="btn-action text-xs py-1.5 px-3 flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto"
              >
                <span>Visit GitHub</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Right: Small, Authentic Code Object */}
          <div className="lg:col-span-5 w-full">
            <div className="border border-[#292C33] bg-[#14161A] rounded-lg p-5 font-mono text-xs shadow-sm">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#292C33] text-[11px] text-[#6F737D]">
                <span>developer.ts</span>
                <span className="text-[#9B8AFB]">OBJECT</span>
              </div>

              <div className="text-[#A1A4AD] leading-relaxed">
                <div>
                  <span className="text-[#9B8AFB]">const</span>{' '}
                  <span className="text-[#E8E8EA]">developer</span> = &#123;
                </div>

                <div className="pl-4 pt-1">
                  <span className="text-[#6F737D]">interests</span>: [
                  <div className="pl-4 text-[#55D68A]">&quot;web applications&quot;,</div>
                  <div className="pl-4 text-[#55D68A]">&quot;backend systems&quot;,</div>
                  <div className="pl-4 text-[#55D68A]">&quot;developer tools&quot;</div>
                  ],
                </div>

                <div className="pl-4 pt-2">
                  <span className="text-[#6F737D]">currently</span>:{' '}
                  <span className="text-[#55D68A]">&quot;building&quot;</span>,
                </div>

                <div className="pl-4 pt-1">
                  <span className="text-[#6F737D]">philosophy</span>:{' '}
                  <span className="text-[#55D68A]">&quot;ship &gt; perfect&quot;</span>
                </div>

                <div className="pt-2">&#125;;</div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#292C33] text-[10px] text-[#6F737D]">
                // Simple mental models over complex abstractions.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
