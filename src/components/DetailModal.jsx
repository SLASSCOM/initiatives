import { useRef, useEffect } from 'react'
import { segmentIcons } from './SegmentRow'
import { hrefFor, linkHandler } from '../router'

function placementSummary(placements) {
  const groupCount = placements.reduce((n, p) => n + p.groups.length, 0)
  const segmentCount = placements.length
  const groupLabel = groupCount === 1 ? 'group' : 'groups'
  const segmentLabel = segmentCount === 1 ? 'segment' : 'segments'
  return `${groupCount} ${groupLabel} · ${segmentCount} ${segmentLabel}`
}

export default function DetailModal({ initiative, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !initiative) return
    if (typeof dialog.showModal === 'function' && !dialog.open) {
      dialog.showModal()
    }
    return () => {
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close()
      }
    }
  }, [initiative])

  const handleBackdropClick = (e) => {
    const dialog = dialogRef.current
    if (!dialog || e.target !== dialog) return

    const rect = dialog.getBoundingClientRect()
    const isInsideDialog =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width

    if (!isInsideDialog) {
      onClose()
    }
  }

  if (!initiative) return null

  return (
    <dialog
      ref={dialogRef}
      className="detail-modal"
      onClick={handleBackdropClick}
      onClose={onClose}
      aria-label={`Details for ${initiative.title}`}
    >
      <div className="relative">
        <div
          className="h-1.5"
          style={{ backgroundColor: initiative.forum?.color || '#0C2340' }}
        />

        <div className="p-6">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-bg-primary hover:bg-border-subtle flex items-center justify-center transition-colors text-text-secondary hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue cursor-pointer"
            aria-label="Close dialog"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {initiative.isNew && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-badge-new-bg text-badge-new mb-4">
              ✦ New Initiative
            </span>
          )}

          <h2 className="font-heading text-text-primary font-bold text-xl leading-tight pr-8 mb-3">
            {initiative.title}
          </h2>

          <div className="flex flex-col gap-2.5 mb-5">
            {initiative.forum && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary w-[5.5rem] shrink-0">
                  Led by
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: initiative.forum.color }}
                >
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                  {initiative.forum.name}
                </span>
              </div>
            )}
            {initiative.supportingForums?.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary w-[5.5rem] shrink-0">
                  Supported by
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {initiative.supportingForums.map((supportForum) => (
                    <span
                      key={supportForum.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: supportForum.color }}
                    >
                      <span className="w-2 h-2 rounded-full bg-white/30" />
                      {supportForum.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border-subtle/60 pt-5 mt-1">
            <p className="text-text-secondary text-sm leading-relaxed">
              {initiative.description}
            </p>

            {initiative.page?.route && (
              <a
                href={hrefFor(initiative.page.route)}
                onClick={linkHandler(initiative.page.route, onClose)}
                className="mt-5 group flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white bg-brand-blue hover:bg-brand-blue-light transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
              >
                <span>{initiative.page.label || 'Learn more'}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
            )}
          </div>

          {initiative.placements?.length > 0 && (
            <div className="border-t border-border-subtle/60 pt-5 mt-5">
              <div className="flex items-baseline justify-between gap-3 mb-3">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">
                  Contributes to
                </h3>
                <span className="text-[11px] text-text-secondary/70">
                  {placementSummary(initiative.placements)}
                </span>
              </div>

              <div className="space-y-2.5">
                {initiative.placements.map((placement) => (
                  <div
                    key={placement.id}
                    className="rounded-xl border border-border-subtle/70 bg-bg-primary/80 p-3.5"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {segmentIcons[placement.id] && (
                        <span className="text-brand-blue/70 [&>svg]:w-4 [&>svg]:h-4">
                          {segmentIcons[placement.id]}
                        </span>
                      )}
                      <p className="font-heading text-text-primary font-semibold text-sm">
                        {placement.title}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {placement.groups.map((group) => (
                        <span
                          key={group}
                          className="inline-flex items-center px-2.5 py-1 rounded-full bg-bg-card border border-border-subtle text-[11px] font-medium text-text-secondary"
                        >
                          {group}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
