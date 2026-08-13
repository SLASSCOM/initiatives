import { useRef, useEffect } from 'react'

export default function DetailModal({ initiative, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    // We use a timeout to avoid conflicts with React state updates when clicking cards rapidly
    if (initiative) {
      setTimeout(() => dialog.showModal(), 0)
    } else {
      dialog.close()
    }
  }, [initiative])

  // Light-dismiss: click on backdrop to close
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

  const handleClose = () => {
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="detail-modal"
      onClick={handleBackdropClick}
      onClose={handleClose}
      aria-label={initiative ? `Details for ${initiative.title}` : undefined}
    >
      {initiative && (
        <div className="relative">
          {/* Colored header strip */}
          <div
            className="h-1.5"
            style={{ backgroundColor: initiative.forum?.color || '#0C2340' }}
          />

          <div className="p-6">
            {/* Close button */}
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

            {/* New badge */}
            {initiative.isNew && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-badge-new-bg text-badge-new mb-4">
                ✦ New Initiative
              </span>
            )}

            {/* Title */}
            <h2 className="font-heading text-text-primary font-bold text-xl leading-tight pr-8 mb-3">
              {initiative.title}
            </h2>

            {/* Forum chip */}
            {initiative.forum && (
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white mb-5"
                style={{ backgroundColor: initiative.forum.color }}
              >
                <span className="w-2 h-2 rounded-full bg-white/30" />
                {initiative.forum.name}
              </span>
            )}

            {/* Description */}
            <div className="border-t border-border-subtle/60 pt-5 mt-1">
              <p className="text-text-secondary text-sm leading-relaxed">
                {initiative.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
