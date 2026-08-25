export default function InitiativeCard({ id, initiative, forum, supportingForums = [], animationDelay, onClick, isSelected, isDimmed, isLead }) {
  const supportNames = supportingForums.map((f) => f.name).join(', ')
  const ariaLabel = [
    initiative.title,
    forum ? `led by ${forum.name}` : null,
    supportNames ? `supported by ${supportNames}` : null,
  ].filter(Boolean).join(' — ')

  const leadBorder = isLead && forum
    ? {
        borderLeftColor: forum.color,
        borderColor: forum.color,
        boxShadow: `0 0 0 1px ${forum.color}, 0 4px 12px ${forum.color}20`
      }
    : forum?.color
      ? { borderLeftColor: forum.color }
      : undefined

  return (
    <div
      className={`relative group transition-[opacity,filter] duration-300 w-full ${
        isDimmed ? 'z-0 opacity-30 grayscale pointer-events-none' : 'z-10'
      }`}
    >
      <button
        id={`card-${id}`}
        type="button"
        onClick={isDimmed ? undefined : onClick}
        aria-disabled={isDimmed}
        className={`card-animate relative w-full text-left rounded-xl p-3.5 sm:p-4 transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue border-l-4 ${
          isDimmed
            ? 'bg-bg-card border-y border-r border-border-subtle/40 border-l-border-subtle/50 cursor-default'
            : isLead
              ? 'bg-bg-card border-2 cursor-pointer hover:-translate-y-0.5'
              : isSelected
                ? 'bg-brand-blue/5 border-y border-r border-brand-blue/40 shadow-inner cursor-pointer'
                : 'bg-bg-card border border-border-subtle/70 shadow-xs hover:-translate-y-0.5 hover:shadow-md hover:shadow-brand-blue/5 hover:border-slate-300 cursor-pointer'
        }`}
        style={{ animationDelay: `${animationDelay}s`, ...leadBorder }}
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
                {forum.shortName || forum.name}
              </span>
            )}
            {supportingForums.map((supportForum) => (
              <span
                key={supportForum.id}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-medium text-text-secondary bg-bg-primary border border-border-subtle"
                title={`Supported by ${supportForum.name}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-text-secondary/30 flex-shrink-0" />
                {supportForum.shortName || supportForum.name}
              </span>
            ))}
          </div>
        )}
      </button>
    </div>
  )
}
