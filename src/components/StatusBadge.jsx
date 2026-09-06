// src/components/StatusBadge.jsx
export default function StatusBadge() {
  return (
    <div className="inline-flex items-center gap-2 bg-card border border-border/60 rounded-full px-3 py-1.5 text-xs">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
      </span>
      <span className="text-muted">Currently working on</span>
      <span className="text-text font-medium">Portfolio</span>
    </div>
  );
}
