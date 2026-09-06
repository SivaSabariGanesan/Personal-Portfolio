// src/components/QuoteBlock.jsx
import React from 'react';

export default function QuoteBlock({
  quote = "With great power comes great electricity bill",
  author = "Dr. Who",
}) {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <div className="flex flex-col items-end">
          {/* Main Quote Container */}
          <div className="w-full relative border border-gray p-6 md:p-8 text-center sm:text-left">
            {/* Top-left quote symbol box */}
            <div className="absolute -top-3.5 left-4 sm:left-6 bg-bg px-2 border border-gray text-gray text-2xl font-serif leading-none select-none">
              &ldquo;
            </div>

            {/* Quote text */}
            <p className="text-white text-base md:text-xl font-medium tracking-wide">
              {quote}
            </p>

            {/* Bottom-right quote symbol box */}
            <div className="absolute -bottom-3.5 right-4 sm:right-6 bg-bg px-2 border border-gray text-gray text-2xl font-serif leading-none select-none">
              &rdquo;
            </div>
          </div>

          {/* Author Box */}
          <div className="border border-gray border-t-0 px-4 py-2 text-gray text-sm md:text-base bg-bg">
            - {author}
          </div>
        </div>
      </div>
    </section>
  );
}
