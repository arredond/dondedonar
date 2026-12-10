import { useOpeningStatus } from '../hooks/useOpeningStatus'

const TONES = {
  open: { text: 'text-green-600', dot: 'bg-green-500', label: 'Abierto ahora' },
  closed: { text: 'text-gray-400', dot: 'bg-gray-400', label: 'Cerrado ahora' },
  temporarilyClosed: {
    text: 'text-amber-600',
    dot: 'bg-amber-500',
    label: 'Cerrado temporalmente',
  },
  permanentlyClosed: { text: 'text-brand', dot: 'bg-brand', label: 'Cerrado permanentemente' },
}

// A point's status right now, refreshed every minute. Renders nothing when
// opening_hours is missing or unparseable.
export default function OpenStatusBadge({ openingHours, region }) {
  const status = useOpeningStatus(openingHours, region)
  if (!status) return null

  const tone = status.permanentlyClosed
    ? TONES.permanentlyClosed
    : status.temporarilyClosed
      ? TONES.temporarilyClosed
      : status.isOpen
        ? TONES.open
        : TONES.closed

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${tone.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${tone.dot}`} />
      {tone.label}
    </span>
  )
}
