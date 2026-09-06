// src/components/CodeSnippetCard.jsx
import React from 'react';

export default function CodeSnippetCard() {
  return (
    <div className="border border-border bg-[#090C13] rounded-xl p-5 sm:p-6 shadow-xl relative font-mono text-xs sm:text-sm select-none">
      {/* Top Language Badge */}
      <div className="absolute top-4 right-4 text-[11px] font-bold text-muted bg-[#151B27] px-2 py-0.5 rounded border border-border/80">
        JS
      </div>

      <div className="text-slate-300 leading-relaxed overflow-x-auto scrollbar-hide">
        <div>
          <span className="text-[#F59E0B]">const</span>{' '}
          <span className="text-white font-bold">developer</span> = &#123;
        </div>

        <div className="pl-6 pt-1">
          <span className="text-slate-400">name</span>:{' '}
          <span className="text-[#34D399]">&quot;Siva Sabari&quot;</span>,
        </div>

        <div className="pl-6 pt-0.5">
          <span className="text-slate-400">role</span>:{' '}
          <span className="text-[#34D399]">&quot;Student &amp; Developer&quot;</span>,
        </div>

        <div className="pl-6 pt-0.5">
          <span className="text-slate-400">location</span>:{' '}
          <span className="text-[#34D399]">&quot;Chennai, India&quot;</span>,
        </div>

        <div className="pl-6 pt-0.5">
          <span className="text-slate-400">passion</span>: [
          <span className="text-[#34D399]">&quot;Web Development&quot;</span>,{' '}
          <span className="text-[#34D399]">&quot;Problem Solving&quot;</span>],
        </div>

        <div className="pl-6 pt-0.5">
          <span className="text-slate-400">currently</span>:{' '}
          <span className="text-[#34D399]">&quot;Building new ideas&quot;</span>,
        </div>

        <div className="pl-6 pt-0.5">
          <span className="text-slate-400">goal</span>:{' '}
          <span className="text-[#34D399]">&quot;Create meaningful products&quot;</span>
        </div>

        <div className="pt-1">&#125;;</div>
      </div>
    </div>
  );
}
