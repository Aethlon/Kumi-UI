import * as React from "react"

/*
 * useLongPress — the press-and-hold primitive from docs/MICRO-INTERACTIONS.md.
 *
 * Threshold 500ms, 8px movement tolerance, cancel on pointer cancel/leave or
 * Escape. Long press is always a shortcut: the caller keeps a visible action
 * and a keyboard path (Shift+F10 / the ContextMenu key fire onLongPress).
 *
 * The returned `pressing` state drives the progress affordance; pair it with a
 * ring whose animation duration is `threshold` so the hold is visible:
 *
 *   <div {...handlers} style={{ "--hold": `${threshold}ms` }} />
 */

export interface UseLongPressOptions {
  /** Fired once the press is held for `threshold` ms, or via Shift+F10 / ContextMenu. */
  onLongPress?: () => void
  /** Hold time in ms before the long press commits. Clamped 300–800. */
  threshold?: number
  /** Max pointer drift in px before the press cancels (a scroll wins). */
  moveTolerance?: number
  /** Disables the gesture entirely. */
  disabled?: boolean
  /** Buzz on commit where the platform supports it. Default true. */
  haptic?: boolean
}

export interface UseLongPressResult {
  /** True while a valid press is being held (drives the progress ring). */
  pressing: boolean
  /** Effective threshold after clamping. */
  threshold: number
  /** Spread onto the target element. */
  handlers: {
    onPointerDown: (event: React.PointerEvent) => void
    onPointerMove: (event: React.PointerEvent) => void
    onPointerUp: (event: React.PointerEvent) => void
    onPointerCancel: (event: React.PointerEvent) => void
    onPointerLeave: (event: React.PointerEvent) => void
    onKeyDown: (event: React.KeyboardEvent) => void
    onClickCapture: (event: React.MouseEvent) => void
  }
}

export function useLongPress({
  onLongPress,
  threshold = 500,
  moveTolerance = 8,
  disabled = false,
  haptic = true,
}: UseLongPressOptions = {}): UseLongPressResult {
  const hold = Math.min(800, Math.max(300, threshold))
  const [pressing, setPressing] = React.useState(false)
  const timer = React.useRef<number | null>(null)
  const origin = React.useRef<{ x: number; y: number } | null>(null)
  const fired = React.useRef(false)

  const clear = React.useCallback(() => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current)
      timer.current = null
    }
    origin.current = null
    setPressing(false)
  }, [])

  React.useEffect(() => clear, [clear])

  const commit = React.useCallback(() => {
    fired.current = true
    setPressing(false)
    if (haptic && typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(10)
    }
    onLongPress?.()
  }, [haptic, onLongPress])

  const handlers = React.useMemo(
    () => ({
      onPointerDown(event: React.PointerEvent) {
        if (disabled || event.button !== 0) return
        origin.current = { x: event.clientX, y: event.clientY }
        fired.current = false
        setPressing(true)
        timer.current = window.setTimeout(commit, hold)
      },
      onPointerMove(event: React.PointerEvent) {
        if (!origin.current) return
        const dx = event.clientX - origin.current.x
        const dy = event.clientY - origin.current.y
        if (Math.hypot(dx, dy) > moveTolerance) clear()
      },
      onPointerUp() {
        clear()
      },
      onPointerCancel() {
        clear()
      },
      onPointerLeave() {
        clear()
      },
      onKeyDown(event: React.KeyboardEvent) {
        if (disabled) return
        if (event.key === "Escape") {
          clear()
          return
        }
        // Keyboard equivalent: Shift+F10 or the dedicated ContextMenu key.
        if ((event.shiftKey && event.key === "F10") || event.key === "ContextMenu") {
          event.preventDefault()
          commit()
        }
      },
      // A committed long press must not also fire the row's click.
      onClickCapture(event: React.MouseEvent) {
        if (fired.current) {
          event.preventDefault()
          event.stopPropagation()
          fired.current = false
        }
      },
    }),
    [commit, clear, disabled, hold, moveTolerance],
  )

  return { pressing, threshold: hold, handlers }
}
