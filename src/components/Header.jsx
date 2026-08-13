export default function Header({ forums }) {
  return (
    <header className="sticky top-0 z-50 bg-brand-blue/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-brand-blue/20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo & Title */}
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="./slasscom-logo-WHITE--1536x294.webp"
              alt="SLASSCOM"
              className="h-7 sm:h-8 w-auto flex-shrink-0"
            />
            <h1 className="font-heading text-white font-bold text-base sm:text-lg leading-tight truncate border-l border-white/20 pl-3">
              SLASSCOM Initiatives
            </h1>
          </div>

          {/* Forum Legend */}
          <div className="hidden md:flex items-center gap-1.5 flex-wrap justify-end">
            {Object.entries(forums).map(([id, forum]) => (
              <span
                key={id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold text-white/90 bg-white/10 border border-white/10 transition-colors hover:bg-white/20"
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: forum.color }}
                />
                {forum.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
