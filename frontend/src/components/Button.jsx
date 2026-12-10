// The app's one pill button. With `href` it renders a link (opening in a new
// tab, as every link in the app does), otherwise a <button type="button">.
// `className` is for layout only (width, alignment, margins): looks come from
// `variant` and `size`, so buttons stay consistent across components.
//
// variant:
//   primary   — red, the main action of a card ("Inscríbete online")
//   secondary — grey outline, actions next to a primary one ("Más información")
//   outline   — dark outline ("Cómo llegar")
//   floating  — white with a shadow, floating over the map ("Mostrar lista")

const VARIANTS = {
  primary: 'bg-brand text-white hover:bg-brand-700',
  secondary: 'border border-gray-300 text-gray-800 hover:bg-gray-50',
  outline: 'border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white',
  floating: 'bg-white text-gray-900 shadow-md hover:bg-gray-50',
}

const SIZES = {
  sm: 'px-3.5 py-1.5',
  md: 'px-4 py-2',
  lg: 'px-5 py-2.5',
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2'

/**
 * @param {{
 *   variant?: 'primary' | 'secondary' | 'outline' | 'floating',
 *   size?: 'sm' | 'md' | 'lg',
 *   href?: string,
 *   className?: string,
 *   children?: import('react').ReactNode,
 *   [key: string]: any,
 * }} props
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  children,
  ...rest
}) {
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`
  if (href) {
    // tel: and mailto: links stay in the page; web links open a new tab.
    const external = /^https?:/.test(href)
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  )
}
