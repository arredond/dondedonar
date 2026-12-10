import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import Dropdown from './Dropdown'
import IconButton from './IconButton'
import { ChevronLeftIcon, CloseIcon, InfoIcon, SearchIcon } from './icons'
import PointCard from './PointCard'
import { getPointInfo } from '../lib/pointHelpers'
import { haversine } from '../lib/geo'

// Accent-insensitive, case-insensitive match against name/address/locality.
function normalize(str) {
  return (str ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

function matchesQuery(point, query) {
  if (!query) return true
  const { name, address, locality } = getPointInfo(point)
  const haystack = normalize([name, address, locality].filter(Boolean).join(' '))
  return haystack.includes(normalize(query))
}

// Why distances are approximate: they're measured from the map's centre
// until the user shares their location.
function LocationTooltip() {
  return (
    <Dropdown
      panel="tooltip"
      title="Información sobre distancias"
      label={
        <>
          <InfoIcon size={14} />
          Distancia aproximada
        </>
      }
      triggerClassName="flex items-center gap-1 text-xs text-amber-600 hover:text-amber-700 transition-colors"
    >
      Las distancias se calculan desde el centro del mapa. Para medidas más precisas, comparte tu
      ubicación cuando el navegador te lo solicite.
    </Dropdown>
  )
}

export default function ListPanel({
  fixedPoints,
  mobilePoints,
  selectedPoint,
  onSelectPoint,
  onHoverPoint,
  onClose,
  refPoint,
  locationGranted,
}) {
  const [query, setQuery] = useState('')
  const scrollRef = useRef(null)
  const selectedRef = useRef(null)

  useEffect(() => {
    if (selectedRef.current && scrollRef.current) {
      selectedRef.current.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }
  }, [selectedPoint])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [query])

  // useLayoutEffect runs before paint, avoiding scroll-anchoring interference.
  // String key ensures reliable primitive comparison when refPoint object changes.
  const refPointKey = refPoint ? `${refPoint.lat.toFixed(4)},${refPoint.lng.toFixed(4)}` : null
  useLayoutEffect(() => {
    if (!locationGranted && selectedPoint && scrollRef.current) {
      scrollRef.current.scrollTop = 0
    }
  }, [refPointKey])

  const all = [...mobilePoints, ...fixedPoints].filter(point => matchesQuery(point, query))

  const withDistance = all.map(point => {
    const [lng, lat] = point.geometry.coordinates
    const dist = refPoint ? haversine(refPoint.lat, refPoint.lng, lat, lng) : null
    return { point, dist }
  })

  if (refPoint) {
    withDistance.sort((a, b) => a.dist - b.dist)
  }

  return (
    <div className="fixed inset-0 z-40 md:relative md:inset-auto md:z-auto md:w-[var(--list-width,420px)] md:flex-1 md:min-h-0 flex flex-col bg-white overflow-hidden md:rounded-2xl md:shadow-xl">
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">
            {withDistance.length} {withDistance.length === 1 ? 'punto' : 'puntos'}
          </span>
          {!locationGranted && <LocationTooltip />}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 transition-colors"
        >
          <ChevronLeftIcon />
          Ocultar lista
        </button>
      </div>
      <div className="px-6 py-3 border-b border-gray-100">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Buscar por nombre o dirección"
            aria-label="Buscar por nombre o dirección"
            className="w-full pl-9 pr-9 py-2 text-sm bg-gray-100 rounded-full outline-none focus:ring-2 focus:ring-brand-200 placeholder:text-gray-400"
          />
          {query && (
            <IconButton
              label="Borrar búsqueda"
              onClick={() => setQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2"
            >
              <CloseIcon />
            </IconButton>
          )}
        </div>
      </div>
      <div ref={scrollRef} className="overflow-y-auto flex-1 pb-[env(safe-area-inset-bottom)]">
        {withDistance.length === 0 && (
          <p className="text-sm text-gray-400 text-center mt-12">
            {query ? 'No se han encontrado puntos.' : 'No hay puntos para esta fecha.'}
          </p>
        )}
        {withDistance.map(({ point, dist }, i) => (
          <PointCard
            key={point.properties.name + i}
            point={point}
            isSelected={point === selectedPoint}
            distanceKm={dist}
            onClick={() => onSelectPoint(point)}
            // Mouse only: a tap on a touch screen also fires enter (with no
            // leave), which would leave its marker stuck highlighted.
            onPointerEnter={e => e.pointerType === 'mouse' && onHoverPoint?.(point)}
            onPointerLeave={e => e.pointerType === 'mouse' && onHoverPoint?.(null)}
            itemRef={point === selectedPoint ? selectedRef : null}
          />
        ))}
      </div>
    </div>
  )
}
