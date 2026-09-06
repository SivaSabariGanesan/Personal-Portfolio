// src/components/QuoteBlock.jsx
import React from 'react';

export default function QuoteBlock({
  quote = "With great power comes great electricity bill",
  author = "Dr. Who",
}) {
  return (
    <section className="py-8 md:py-12">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <div className="flex flex-col items-end">
          {/* Main Quote Container */}
          <div className="w-full relative border border-border/80 bg-card rounded-lg p-6 md:p-8 text-center sm:text-left shadow-lg">
            {/* Top-left quote symbol box */}
            <div className="absolute -top-3.5 left-4 sm:left-6 bg-card-dark px-2.5 py-0.5 rounded border border-border/80 text-accent text-xl font-serif leading-none select-none">
              &ldquo;
            </div>

            {/* Quote text */}
            <p className="text-white text-base md:text-lg font-medium tracking-wide font-sans">
              {quote}
            </p>

            {/* Bottom-right quote symbol box */}
            <div className="absolute -bottom-3.5 right-4 sm:right-6 bg-card-dark px-2.5 py-0.5 rounded border border-border/80 text-accent text-xl font-serif leading-none select-none">
              &rdquo;
            </div>
          </div>

          {/* Author Box */}
          <div className="border border-border/80 border-t-0 rounded-b-md px-4 py-1.5 text-muted text-xs sm:text-sm bg-card-dark font-mono">
            - {author}
          </div>
        </div>
      </div>
    </section>
  );
}
