// src/components/SectionDivider.jsx
// Thin horizontal line divider with optional label
export default function SectionDivider({ label }) {
  return (
    <div className="relative flex items-center gap-3 my-10">
      <div className="flex-1 h-px bg-border/40" />
      {label && (
        <span className="text-muted/50 text-xs font-mono whitespace-nowrap">{label}</span>
      )}
      <div className="flex-1 h-px bg-border/40" />
    </div>
  );
}
