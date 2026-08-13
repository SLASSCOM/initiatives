export default function InitiativeCard({ id, initiative, forum, supportingForums = [], animationDelay, onClick, isSelected }) {
  const supportNames = supportingForums.map((f) => f.name).join(', ')
  const ariaLabel = [
    initiative.title,
    forum ? `led by ${forum.name}` : null,
    supportNames ? `supported by ${supportNames}` : null,
  ].filter(Boolean).join(' — ')

  return (
    <div className="relative group">
      <button
        id={`card-${id}`}
        type="button"
        onClick={onClick}
        className={`card-animate relative w-full h-full text-left rounded-xl border p-3.5 sm:p-4 cursor-pointer transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
          isSelected 
            ? 'bg-brand-blue/5 border-brand-blue/40 shadow-inner' 
            : 'bg-bg-card border-border-subtle/80 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-blue/5 hover:border-brand-blue/20'
        }`}
        style={{ animationDelay: `${animationDelay}s` }}
        aria-label={ariaLabel}
        aria-pressed={isSelected}
      >
        {/* New Badge */}
        {initiative.isNew && (
          <span className="badge-pulse absolute -top-1.5 -right-1.5 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-badge-new text-white shadow-sm">
            New
          </span>
        )}

        {/* Title */}
        <p className={`font-semibold text-[13px] sm:text-sm leading-snug pr-6 transition-colors duration-200 ${
          isSelected ? 'text-brand-blue' : 'text-text-primary group-hover:text-brand-blue'
        }`}>
          {initiative.title}
        </p>

        {/* Forum chips: lead in color, supporting in grey */}
        {(forum || supportingForums.length > 0) && (
          <div className="flex flex-wrap items-center gap-1 mt-2.5">
            {forum && (
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold text-white"
                style={{ backgroundColor: forum.color }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/40 flex-shrink-0" />
                {forum.name}
              </span>
            )}
            {supportingForums.map((supportForum) => (
              <span
                key={supportForum.id}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-medium text-text-secondary bg-bg-primary border border-border-subtle"
                title={`Supported by ${supportForum.name}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary/30 flex-shrink-0" />
                {supportForum.name}
              </span>
            ))}
          </div>
        )}
      </button>
    </div>
  )
}
