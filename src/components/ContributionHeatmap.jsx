// src/components/ContributionHeatmap.jsx
import React from 'react';

export default function ContributionHeatmap() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const days = ['Mon', 'Wed', 'Fri'];

  // Generate 32 columns x 7 days realistic distribution
  const cols = 28;
  const rows = 7;

  // Pattern of activity intensities: 0 = none, 1 = low, 2 = mid, 3 = high gold
  const sampleIntensity = (c, r) => {
    const seed = (c * 13 + r * 7) % 19;
    if (seed === 1 || seed === 5 || seed === 9) return 3; // high gold
    if (seed === 2 || seed === 8 || seed === 14) return 2; // mid gold
    if (seed > 10) return 1; // subtle gold
    return 0; // inactive
  };

  const getColor = (val) => {
    switch (val) {
      case 3:
        return 'bg-[#E5A93C]';
      case 2:
        return 'bg-[#E5A93C]/60';
      case 1:
        return 'bg-[#E5A93C]/25';
      default:
        return 'bg-[#151B27]';
    }
  };

  return (
    <div className="border border-border bg-card rounded-xl p-5 sm:p-6 shadow-xl">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-white text-lg sm:text-xl font-bold font-mono">
          <span className="text-gold mr-1">#</span>activity
        </h2>
        <span className="text-muted text-xs font-mono">Consistent is the key.</span>
      </div>

      {/* Heatmap Matrix */}
      <div className="overflow-x-auto pb-4 scrollbar-hide">
        <div className="min-w-[500px]">
          {/* Months Row */}
          <div className="flex justify-between pl-8 pr-2 text-[11px] text-muted font-mono mb-2">
            {months.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>

          {/* Grid with Day Labels */}
          <div className="flex gap-2 items-center">
            {/* Day Labels */}
            <div className="flex flex-col justify-between text-[10px] text-muted font-mono h-[86px] pr-1 select-none">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>

            {/* Matrix Dots */}
            <div className="grid grid-flow-col gap-1.5 flex-1" style={{ gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}>
              {Array.from({ length: cols * rows }).map((_, i) => {
                const c = Math.floor(i / rows);
                const r = i % rows;
                const level = sampleIntensity(c, r);
                return (
                  <div
                    key={i}
                    className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-sm ${getColor(level)} transition-all hover:scale-125 cursor-pointer`}
                    title={`Day activity: ${level > 0 ? `${level * 3} contributions` : 'No contributions'}`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Activity Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-border/80 text-center font-mono mt-2">
        <div>
          <div className="text-xl sm:text-2xl font-bold text-white">50+</div>
          <div className="text-xs text-muted">Commits</div>
        </div>
        <div>
          <div className="text-xl sm:text-2xl font-bold text-white">20+</div>
          <div className="text-xs text-muted">Repositories</div>
        </div>
        <div>
          <div className="text-xl sm:text-2xl font-bold text-white">10+</div>
          <div className="text-xs text-muted">Projects</div>
        </div>
        <div>
          <div className="text-xl sm:text-2xl font-bold text-gold">∞</div>
          <div className="text-xs text-muted">Ideas</div>
        </div>
      </div>
    </div>
  );
}
