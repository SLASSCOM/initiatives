import InitiativeCard from './InitiativeCard'

export default function TargetGroupColumn({ targetGroup, initiatives, forums, segmentIndex, onCardClick, selectedId, selectedForumId }) {
  const hasCards = targetGroup.initiativeIds && targetGroup.initiativeIds.length > 0

  return (
    <div className="bg-bg-card p-4 sm:p-5">
      {/* Target Group Sub-header */}
      <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-border-subtle/60">
        <h3 className="font-heading text-text-primary font-semibold text-sm tracking-tight">
          {targetGroup.title}
        </h3>
        {hasCards && (
          <span className="ml-auto text-[10px] font-semibold text-text-secondary/50 bg-bg-primary rounded-full px-2 py-0.5">
            {targetGroup.initiativeIds.length}
          </span>
        )}
      </div>

      {/* Cards Stack */}
      {hasCards ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5">
          {targetGroup.initiativeIds.map((id, cardIndex) => {
            const initiative = initiatives[id]
            if (!initiative) return null
            const forum = forums[initiative.forumId]
            const supportingForums = (initiative.supportingForumIds || [])
              .map((forumId) => forums[forumId] ? { id: forumId, ...forums[forumId] } : null)
              .filter(Boolean)

            const isLead = Boolean(selectedForumId) && initiative.forumId === selectedForumId
            const isDimmed = Boolean(selectedForumId) && !isLead && !(initiative.supportingForumIds || []).includes(selectedForumId)

            return (
              <InitiativeCard
                key={id}
                id={id}
                initiative={initiative}
                forum={forum}
                supportingForums={supportingForums}
                animationDelay={segmentIndex * 0.05 + cardIndex * 0.06}
                onClick={() => onCardClick(id)}
                isSelected={selectedId === id}
                isDimmed={isDimmed}
                isLead={isLead}
              />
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
