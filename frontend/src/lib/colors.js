// Colours the app defines itself, as hex, for the places Tailwind classes
// can't reach: tailwind.config.js builds its `brand` colour from these (so
// `bg-brand`, `text-brand-700`, ...), and MapView paints its markers with
// them. Everything else uses Tailwind's default palette by class name.
// Values are Tailwind's own red-*, gray-900 and amber-600.

/** Brand red: selected state, title links, primary buttons. DEFAULT is 600. */
export const BRAND = {
  50: '#fef2f2',
  200: '#fecaca',
  400: '#f87171',
  600: '#dc2626',
  700: '#b91c1c',
}

/** Near-black for text, outlines and unselected markers (Tailwind's gray-900). */
export const INK = '#111827'

/** Temporarily closed / needs attention (Tailwind's amber-600). */
export const WARNING = '#d97706'
