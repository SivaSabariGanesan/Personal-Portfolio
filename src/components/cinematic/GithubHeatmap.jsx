// src/components/cinematic/GithubHeatmap.jsx
// Compact live GitHub contribution graph widget for SivaSabariGanesan
// Recolored to match site palette with resilient SVG fallback

import React, { useState } from 'react';
import { GitCommit, ExternalLink } from 'lucide-react';

export default function GithubHeatmap() {
  const [imgError, setImgError] = useState(false);
  const username = 'SivaSabariGanesan';

  // Live recolored widget URL using GitHub chart service (cyan #00e5ff)
  const chartUrl = `https://ghchart.rshah.org/00e5ff/${username}`;

  return (
    <div className="border border-grid/60 bg-surface/50 p-2.5 rounded max-w-[480px] w-full group hover:border-cyan/40 transition-colors">
      <div className="flex items-center justify-between text-[0.6rem] font-mono text-muted mb-1.5 px-1">
        <div className="flex items-center gap-1.5">
          <GitCommit className="w-3 h-3 text-cyan" />
          <span className="text-bone/80">GITHUB CONTRIBUTIONS</span>
          <span className="text-cyan">@{username}</span>
        </div>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noreferrer"
          className="text-muted hover:text-cyan flex items-center gap-1 transition-colors"
          data-cursor="true"
        >
          <span>VIEW</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </a>
      </div>

      {/* Live Chart or Resilient SVG Grid Fallback */}
      <div className="w-full overflow-x-auto py-1 px-0.5">
        {!imgError ? (
          <img
            src={chartUrl}
            alt="SivaSabariGanesan's GitHub Contribution Chart"
            className="w-full h-auto min-h-[52px] filter brightness-95 contrast-125"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          /* SVG Heatmap Simulation Fallback */
          <div className="grid grid-flow-col grid-rows-7 gap-[2px] w-full min-h-[52px]">
            {Array.from({ length: 182 }).map((_, i) => {
              const intensity = (i * 17) % 5;
              const bg = 
                intensity === 0 ? 'bg-[#161B22]' :
                intensity === 1 ? 'bg-cyan/30' :
                intensity === 2 ? 'bg-cyan/50' :
                intensity === 3 ? 'bg-cyan/75' : 'bg-cyan';

              return (
                <div
                  key={i}
                  className={`w-[6px] h-[6px] rounded-[1px] ${bg} transition-opacity`}
                  title={`Activity Level ${intensity}`}
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-[0.55rem] font-mono text-muted/60 mt-1 px-1">
        <span>Less</span>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-[1px] bg-[#161B22]" />
          <span className="w-2 h-2 rounded-[1px] bg-cyan/30" />
          <span className="w-2 h-2 rounded-[1px] bg-cyan/60" />
          <span className="w-2 h-2 rounded-[1px] bg-cyan" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
