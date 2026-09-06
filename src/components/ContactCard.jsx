// src/components/ContactCard.jsx
export default function ContactCard({ icon: Icon, title, lines, accent = false }) {
  return (
    <div
      className={`card-base card-hover rounded-xl flex flex-col gap-3 ${
        accent ? 'border-accent/40' : ''
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`p-2.5 rounded-lg border ${
            accent ? 'border-accent/40 bg-accent/10 text-accent' : 'border-border bg-card-dark text-muted'
          }`}
        >
          <Icon size={16} />
        </div>
        <h3 className="text-text font-semibold text-sm">{title}</h3>
      </div>

      <div className="flex flex-col gap-1.5 pl-1">
        {lines.map((line, i) => (
          <div key={i}>
            {line.href ? (
              <a
                href={line.href}
                target={line.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="text-muted text-sm hover:text-accent transition-colors block"
              >
                {line.label && (
                  <span className="text-muted/60 text-xs mr-1">{line.label}:</span>
                )}
                {line.value}
              </a>
            ) : (
              <div className="text-muted text-sm">
                {line.label && (
                  <span className="text-muted/60 text-xs mr-1">{line.label}:</span>
                )}
                {line.value}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
