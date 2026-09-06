// src/components/QuoteBlock.jsx
export default function QuoteBlock() {
  return (
    <section className="py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="relative card-base border-accent/30 rounded-2xl overflow-hidden">
          {/* Subtle bg accent */}
          <div className="absolute top-0 left-0 w-1 h-full bg-accent/40 rounded-l-2xl" />

          {/* Corner geo */}
          <div className="absolute top-3 right-3 w-8 h-8 border border-accent/15 rounded-sm rotate-12" />

          <div className="pl-6 pr-4 py-6">
            {/* Large quote mark */}
            <div className="text-accent/60 text-6xl font-serif leading-none mb-2 select-none">"</div>

            <blockquote className="text-text text-base md:text-lg font-mono leading-relaxed mb-4 max-w-2xl">
              With great power comes great electricity bill.
            </blockquote>

            <footer className="text-muted text-xs">
              — Dr. Who
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}
