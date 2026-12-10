// Every UI icon in the app, so each one is drawn once. All take a pixel
// `size` (default 16) and a `className`, and inherit their colour from the
// text (currentColor). Decorative by default (aria-hidden): give the button
// or link around them an aria-label when the icon is all there is.
// MapView's marker icons are separate: maplibre markers are plain DOM, not React.

/**
 * @typedef {{ size?: number | string, className?: string, strokeWidth?: number }} IconProps
 */

/** @param {IconProps & { filled?: boolean, children: import('react').ReactNode }} props */
function Svg({ size = 16, className = '', filled = false, strokeWidth = 2, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
      {...(filled
        ? { fill: 'currentColor' }
        : {
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
          })}
    >
      {children}
    </svg>
  )
}

/** @param {IconProps} props */
export function PinIcon(props) {
  return (
    <Svg {...props} filled>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </Svg>
  )
}

/** @param {IconProps} props */
export function ClockIcon(props) {
  return (
    <Svg {...props} filled>
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" />
    </Svg>
  )
}

/** @param {IconProps} props */
export function WarningIcon(props) {
  return (
    <Svg {...props} filled>
      <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
    </Svg>
  )
}

/** @param {IconProps} props */
export function InfoIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </Svg>
  )
}

/** @param {IconProps} props */
export function CloseIcon(props) {
  return (
    <Svg {...props}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </Svg>
  )
}

/** @param {IconProps} props */
export function SearchIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </Svg>
  )
}

/** @param {IconProps} props */
export function ChevronLeftIcon(props) {
  return (
    <Svg {...props}>
      <polyline points="15 18 9 12 15 6" />
    </Svg>
  )
}

/** @param {IconProps} props */
export function ListIcon(props) {
  return (
    <Svg {...props}>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </Svg>
  )
}

/** @param {IconProps} props */
export function ExternalLinkIcon(props) {
  return (
    <Svg {...props}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </Svg>
  )
}
