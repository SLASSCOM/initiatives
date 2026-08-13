import SegmentRow from './SegmentRow'

export default function Matrix({ segments, initiatives, forums, onCardClick, selectedId, selectedForumId }) {
  return (
    <div className="space-y-6">
      {segments.map((segment, index) => (
        <SegmentRow
          key={segment.id}
          segment={segment}
          initiatives={initiatives}
          forums={forums}
          index={index}
          onCardClick={onCardClick}
          selectedId={selectedId}
          selectedForumId={selectedForumId}
        />
      ))}
    </div>
  )
}
