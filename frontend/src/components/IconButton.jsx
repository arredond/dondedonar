// A bare icon button (close, clear search, ...). `label` is required: it's
// the button's accessible name, since the icon itself says nothing to a
// screen reader.

/**
 * @param {{
 *   label: string,
 *   className?: string,
 *   children: import('react').ReactNode,
 *   [key: string]: any,
 * }} props
 */
export default function IconButton({ label, className = '', children, ...rest }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`p-1 rounded-full text-gray-400 hover:text-gray-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
