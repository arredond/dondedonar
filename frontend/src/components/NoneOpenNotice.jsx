import Button from './Button'

// Shown over the map when "Abierto ahora" leaves no points (e.g. late at
// night), which would otherwise look exactly like a broken map. Centered over
// its positioned parent; only the card itself takes clicks, so the map around
// it stays usable.
export default function NoneOpenNotice({ onShowToday }) {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center p-4 pointer-events-none">
      <div className="pointer-events-auto bg-white rounded-2xl shadow-md px-5 py-4 max-w-xs text-center">
        <p className="text-sm font-semibold text-gray-900">
          Ahora mismo no hay ningún punto abierto
        </p>
        <Button onClick={onShowToday} className="mt-3">
          Ver los puntos de hoy
        </Button>
      </div>
    </div>
  )
}
