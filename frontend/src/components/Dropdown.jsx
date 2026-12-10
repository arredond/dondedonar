import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

// A trigger button that opens a panel below it: the title's dropdowns, the
// region info menu and the list's distance tooltip all use it, so they all
// behave the same way:
// - a click outside, or Escape, closes it (Escape also puts focus back on
//   the trigger); clicking a DropdownItem closes it too;
// - the panel opens below the trigger, left-aligned, and if that would run
//   past either edge of the screen (e.g. a word near the end of the title on
//   a phone) it's shifted just enough to stay on screen.
//
// panel: 'menu' (white list of DropdownItems) or 'tooltip' (dark text box).

const PANELS = {
  menu: 'bg-white text-gray-900 text-sm rounded-xl shadow-xl border border-gray-100 py-1',
  tooltip: 'w-56 bg-gray-900 text-white text-xs leading-relaxed rounded-xl shadow-xl p-3',
}

const EDGE_MARGIN = 16

const CloseContext = createContext(() => {})

/**
 * @param {{
 *   label: import('react').ReactNode,
 *   title?: string,
 *   triggerClassName?: string | ((open: boolean) => string),
 *   className?: string,
 *   panel?: 'menu' | 'tooltip',
 *   panelClassName?: string,
 *   children: import('react').ReactNode,
 * }} props
 */
export default function Dropdown({
  label,
  title,
  triggerClassName = '',
  className = '',
  panel = 'menu',
  panelClassName = '',
  children,
}) {
  const [open, setOpen] = useState(false)
  const [shift, setShift] = useState(0)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const panelRef = useRef(null)
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    function handlePointer(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) close()
    }
    function handleKey(e) {
      if (e.key !== 'Escape') return
      close()
      triggerRef.current?.focus()
    }
    document.addEventListener('pointerdown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('pointerdown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open, close])

  // Measured from the unshifted position: shift is reset to 0 on each open.
  useLayoutEffect(() => {
    if (!open || !panelRef.current) return
    const { left, right } = panelRef.current.getBoundingClientRect()
    if (right > window.innerWidth - EDGE_MARGIN) {
      setShift(Math.max(EDGE_MARGIN - left, window.innerWidth - EDGE_MARGIN - right))
    } else if (left < EDGE_MARGIN) {
      setShift(EDGE_MARGIN - left)
    }
  }, [open])

  return (
    <span ref={rootRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        title={title}
        aria-label={typeof label === 'string' ? undefined : title}
        aria-expanded={open}
        onClick={() => {
          setShift(0)
          setOpen(v => !v)
        }}
        className={
          typeof triggerClassName === 'function' ? triggerClassName(open) : triggerClassName
        }
      >
        {label}
      </button>
      {open && (
        <div
          ref={panelRef}
          style={shift ? { transform: `translateX(${shift}px)` } : undefined}
          className={`absolute left-0 top-full mt-2 z-30 max-w-[calc(100vw-2rem)] text-left font-normal normal-case tracking-normal whitespace-normal ${PANELS[panel]} ${panelClassName}`}
        >
          <CloseContext.Provider value={close}>{children}</CloseContext.Provider>
        </div>
      )}
    </span>
  )
}

const ITEM =
  'flex w-full items-center justify-between gap-3 px-3.5 py-2 text-left whitespace-nowrap hover:bg-gray-50 focus-visible:bg-gray-50 focus-visible:outline-none transition-colors'

/**
 * One row of a 'menu' Dropdown: a link with `href` (opens in a new tab, with
 * an external-link icon passed as `icon`), otherwise a button. Closes the
 * dropdown when picked. `selected` marks the current choice in bold.
 *
 * @param {{
 *   href?: string,
 *   onClick?: () => void,
 *   selected?: boolean,
 *   icon?: import('react').ReactNode,
 *   children: import('react').ReactNode,
 * }} props
 */
export function DropdownItem({ href, onClick, selected = false, icon = null, children }) {
  const close = useContext(CloseContext)
  const handleClick = () => {
    onClick?.()
    close()
  }
  const classes = `${ITEM} ${selected ? 'font-semibold' : ''} ${href ? 'hover:text-brand' : ''}`
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={classes}
      >
        {children}
        {icon}
      </a>
    )
  }
  return (
    <button type="button" onClick={handleClick} aria-pressed={selected} className={classes}>
      {children}
      {icon}
    </button>
  )
}
