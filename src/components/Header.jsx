export default function Header({ forums }) {
  return (
    <header className="sticky top-0 z-50 bg-brand-blue/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-brand-blue/20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo & Title */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <div className="min-w-0">
              <h1 className="font-heading text-white font-bold text-base sm:text-lg leading-tight truncate">
                Talent Pillar
              </h1>
              <p className="text-white/50 text-[11px] sm:text-xs font-medium tracking-wide uppercase hidden sm:block">
                SLASSCOM Initiative Matrix
              </p>
            </div>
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
