import { useMemo } from 'react'
import InitiativeCard from './InitiativeCard'
import { useMasonry } from '../hooks/useMasonry'

export default function TargetGroupColumn({ targetGroup, initiatives, forums, segmentIndex, onCardClick, selectedId, selectedForumId }) {
  const initiativeIds = targetGroup.initiativeIds || []
  const hasCards = initiativeIds.length > 0

  const { containerRef, registerItemRef, layout } = useMasonry(initiativeIds, {
    gap: 16,
    maxColumns: 4,
  })

  const positionsMap = useMemo(() => {
    return new Map((layout.positions || []).map((p) => [p.id, p]))
  }, [layout.positions])

  return (
    <div className="bg-bg-card p-4 sm:p-5">
      {/* Target Group Sub-header */}
      <div className="flex items-center gap-2 mb-3.5 pb-2.5 border-b border-border-subtle/60">
        <h3 className="font-heading text-text-primary font-semibold text-sm tracking-tight">
          {targetGroup.title}
        </h3>
        {hasCards && (
          <span className="ml-auto text-[10px] font-semibold text-text-secondary/60 bg-bg-primary rounded-full px-2 py-0.5 border border-border-subtle/50">
            {initiativeIds.length}
          </span>
        )}
      </div>

      {/* Masonry Container */}
      {hasCards ? (
        <div
          ref={containerRef}
          className="relative w-full"
          style={{
            height: layout.height ? `${layout.height}px` : 'auto',
            minHeight: layout.height ? `${layout.height}px` : '60px',
          }}
        >
          {initiativeIds.map((id, cardIndex) => {
            const initiative = initiatives[id]
            if (!initiative) return null
            const forum = forums[initiative.forumId]
            const supportingForums = (initiative.supportingForumIds || [])
              .map((forumId) => (forums[forumId] ? { id: forumId, ...forums[forumId] } : null))
              .filter(Boolean)

            const isLead = Boolean(selectedForumId) && initiative.forumId === selectedForumId
            const isDimmed = Boolean(selectedForumId) && !isLead && !(initiative.supportingForumIds || []).includes(selectedForumId)
            const pos = positionsMap.get(id)

            return (
              <div
                key={id}
                ref={(el) => registerItemRef(id, el)}
                style={
                  pos
                    ? {
                        position: 'absolute',
                        top: `${pos.top}px`,
                        left: `${pos.left}px`,
                        width: `${pos.width}px`,
                        opacity: 1,
                        visibility: 'visible',
                      }
                    : {
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        opacity: 0,
                        visibility: 'hidden',
                        pointerEvents: 'none',
                      }
                }
              >
                <InitiativeCard
                  id={id}
                  initiative={initiative}
                  forum={forum}
                  supportingForums={supportingForums}
                  animationDelay={segmentIndex * 0.05 + cardIndex * 0.04}
                  onClick={() => onCardClick(id)}
                  isSelected={selectedId === id}
                  isDimmed={isDimmed}
                  isLead={isLead}
                />
              </div>
            )
          })}
        </div>
      ) : (
        <div className="py-6 text-center">
          <p className="text-text-secondary/40 text-xs italic">No initiatives yet</p>
        </div>
      )}
    </div>
  )
}

