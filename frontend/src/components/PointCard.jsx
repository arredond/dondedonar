import { getPointInfo, formatDistance, CLOSED_TEMPORARILY_FADE } from '../lib/pointHelpers'
import Button from './Button'
import OpenStatusBadge from './OpenStatusBadge'
import { ClockIcon, PinIcon } from './icons'

// One row of the list panel. The whole row selects the point (click, or
// Enter / Space when focused); "Cómo llegar" inside it is its own link.
export default function PointCard({
  point,
  isSelected,
  onClick,
  onPointerEnter,
  onPointerLeave,
  distanceKm,
  itemRef,
}) {
  const {
    kindLabel,
    name,
    address,
    locality,
    hours,
    openingHours,
    region,
    mapsUrl,
    closedPermanently,
    closedTemporarily,
  } = getPointInfo(point)

  return (
    <div
      ref={itemRef}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      className={`px-6 py-4 cursor-pointer transition-colors focus-visible:outline-none focus-visible:bg-gray-50 ${isSelected ? 'bg-brand-50' : 'hover:bg-gray-50'} ${closedTemporarily ? CLOSED_TEMPORARILY_FADE : ''}`}
      onClick={onClick}
      onKeyDown={e => {
        // Only the row's own keys: Enter on the link inside must just follow it.
        if (e.target !== e.currentTarget || (e.key !== 'Enter' && e.key !== ' ')) return
        e.preventDefault()
        onClick?.()
      }}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">{kindLabel}</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-sm font-semibold text-gray-900 leading-snug">{name}</h3>
            {distanceKm != null && (
              <span className="text-xs text-gray-400 shrink-0">{formatDistance(distanceKm)}</span>
            )}
          </div>
          {(address || locality) && (
            <div className="flex items-center gap-1.5 mt-1.5 text-xs text-gray-500">
              <PinIcon size={12} className="text-gray-400" />
              <span>{[address, locality].filter(Boolean).join(', ')}</span>
            </div>
          )}
          {hours && !closedPermanently && (
            <div className="flex items-start gap-1.5 mt-1 text-xs text-gray-500">
              <ClockIcon size={12} className="mt-0.5 text-gray-400" />
              <span>{hours}</span>
            </div>
          )}
          <div className="mt-1.5">
            <OpenStatusBadge openingHours={openingHours} region={region} />
          </div>
        </div>
        {mapsUrl && !closedPermanently && (
          <Button
            variant="outline"
            size="lg"
            href={mapsUrl}
            onClick={e => e.stopPropagation()}
            className="shrink-0 self-center"
          >
            Cómo llegar
          </Button>
        )}
      </div>
      <div className="mt-4 h-px bg-gray-100" />
    </div>
  )
}
