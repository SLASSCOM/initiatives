import { hrefFor, linkHandler } from '../router'

export default function Header({ forums, selectedForumId, onSelectForum, children }) {
  const chipBase =
    'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

  const rowLayout = forums
    ? 'flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:min-h-16 sm:py-2.5'
    : 'flex items-center justify-between gap-3 min-h-14 py-2.5 sm:min-h-16'

  return (
    <header className="sticky top-0 z-50 bg-brand-blue border-b border-white/10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={rowLayout}>
          {/* Logo & Title */}
          <a
            href={hrefFor()}
            onClick={linkHandler('')}
            aria-label={forums ? undefined : 'SLASSCOM Initiatives'}
            className="flex items-center gap-3 min-w-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img
              src={`${import.meta.env.BASE_URL}slasscom-logo-WHITE--1536x294.webp`}
              alt="SLASSCOM"
              className="h-7 sm:h-8 w-auto flex-shrink-0"
            />
            {forums && (
              <h1 className="font-heading text-white font-bold text-base sm:text-lg leading-tight truncate border-l border-white/20 pl-3">
                SLASSCOM Initiatives
              </h1>
            )}
          </a>

          {/* Page-specific actions (e.g. back link on standalone pages) */}
          {children}

          {/* Forum filters (matrix page only) */}
          {forums && (
          <div className="flex items-center gap-1.5 flex-wrap sm:justify-end" role="group" aria-label="Filter by forum">
            <button
              type="button"
              onClick={() => onSelectForum(null)}
              aria-pressed={selectedForumId === null}
              className={`${chipBase} ${
                selectedForumId === null
                  ? 'text-white bg-white/25 border-white/30'
                  : 'text-white/80 bg-white/10 border-white/10 hover:bg-white/20'
              }`}
            >
              All
            </button>
            {Object.entries(forums).map(([id, forum]) => {
              const isSelected = selectedForumId === id
              return (
                <button
                  type="button"
                  key={id}
                  onClick={() => onSelectForum(isSelected ? null : id)}
                  aria-pressed={isSelected}
                  className={`${chipBase} ${
                    isSelected
                      ? 'text-white border-white/20'
                      : 'text-white/90 bg-white/10 border-white/10 hover:bg-white/20'
                  }`}
                  style={isSelected ? { backgroundColor: forum.color } : undefined}
                >
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: isSelected ? 'rgba(255,255,255,0.7)' : forum.color }}
                  />
                  {forum.shortName || forum.name}
                </button>
              )
            })}
          </div>
          )}
        </div>
      </div>
    </header>
  )
}
