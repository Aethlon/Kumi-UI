import * as React from "react"

import { cn } from "@kumi/utils"

const FADE_MS = 300
/** Horizontal drag distance (px) that commits a swipe-dismiss. */
const SWIPE_THRESHOLD = 80
/** Direction-lock distance (px): past this the gesture is horizontal or a scroll. */
const SWIPE_LOCK_PX = 8

function EphemeralMessage({
  children,
  text,
  durationMs = 4000,
  onExpire,
  className,
}: {
  children?: React.ReactNode
  text?: string
  durationMs?: number
  onExpire?: () => void
  className?: string
}) {
  const [gone, setGone] = React.useState(false)
  const [fading, setFading] = React.useState(false)
  const [progress, setProgress] = React.useState(100)
  const [transitionMs, setTransitionMs] = React.useState(durationMs)
  const [dragX, setDragX] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const [held, setHeld] = React.useState(false)

  const trackRef = React.useRef<HTMLSpanElement>(null)
  const barRef = React.useRef<HTMLSpanElement>(null)
  const expireTimerRef = React.useRef<number | undefined>(undefined)
  const unmountTimerRef = React.useRef<number | undefined>(undefined)
  const frameRef = React.useRef<number | undefined>(undefined)
  const remainingRef = React.useRef(durationMs)
  const segmentStartRef = React.useRef(0)
  const pausedRef = React.useRef(false)
  const hoverRef = React.useRef(false)
  const holdRef = React.useRef(false)
  const dragRef = React.useRef<{
    id: number
    x: number
    y: number
    dx: number
    locked: boolean
    cancelled: boolean
  } | null>(null)
  const expiredRef = React.useRef(false)
  const reducedRef = React.useRef(false)
  const onExpireRef = React.useRef(onExpire)
  onExpireRef.current = onExpire

  function clearExpireTimer() {
    if (expireTimerRef.current !== undefined) {
      window.clearTimeout(expireTimerRef.current)
      expireTimerRef.current = undefined
    }
  }

  function cancelFrame() {
    if (frameRef.current !== undefined && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(frameRef.current)
    }
    frameRef.current = undefined
  }

  function expire() {
    if (expiredRef.current) return
    expiredRef.current = true
    clearExpireTimer()
    setFading(true)
    onExpireRef.current?.()
    unmountTimerRef.current = window.setTimeout(
      () => setGone(true),
      reducedRef.current ? 0 : FADE_MS,
    )
  }

  function schedule(delay: number) {
    clearExpireTimer()
    segmentStartRef.current = Date.now()
    expireTimerRef.current = window.setTimeout(expire, Math.max(delay, 0))
  }

  function animateProgressToZero() {
    if (typeof requestAnimationFrame === "function") {
      frameRef.current = requestAnimationFrame(() => setProgress(0))
    } else {
      setProgress(0)
    }
  }

  React.useEffect(() => {
    remainingRef.current = durationMs
    pausedRef.current = false
    expiredRef.current = false
    const query =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null
    const reduced = query?.matches ?? false
    reducedRef.current = reduced

    if (durationMs <= 0) {
      expire()
    } else if (reduced) {
      setTransitionMs(0)
      schedule(durationMs)
    } else {
      setTransitionMs(durationMs)
      setProgress(100)
      animateProgressToZero()
      schedule(durationMs)
    }

    return () => {
      clearExpireTimer()
      cancelFrame()
      if (unmountTimerRef.current !== undefined) {
        window.clearTimeout(unmountTimerRef.current)
        unmountTimerRef.current = undefined
      }
    }
    // Mount / duration change only — timers are managed via refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durationMs])

  function pause() {
    if (pausedRef.current || expiredRef.current) return
    pausedRef.current = true
    setHeld(true)
    cancelFrame()
    const elapsed = Date.now() - segmentStartRef.current
    remainingRef.current = Math.max(0, remainingRef.current - elapsed)
    clearExpireTimer()
    if (barRef.current && trackRef.current && !reducedRef.current) {
      const trackWidth = trackRef.current.getBoundingClientRect().width
      const barWidth = barRef.current.getBoundingClientRect().width
      if (trackWidth > 0) {
        setTransitionMs(0)
        setProgress((barWidth / trackWidth) * 100)
      }
    }
  }

  function resume() {
    if (!pausedRef.current || expiredRef.current) return
    pausedRef.current = false
    setHeld(false)
    if (reducedRef.current || remainingRef.current <= 0) {
      schedule(remainingRef.current)
      return
    }
    setTransitionMs(remainingRef.current)
    segmentStartRef.current = Date.now()
    animateProgressToZero()
    schedule(remainingRef.current)
  }

  /* Swipe-to-dismiss + hold-to-pause (touch has no hover to pause with).
     Holding pauses the countdown; dragging follows the finger 1:1 with no
     transition, locks direction after 8px (a vertical drift is a scroll and
     cancels), commits at 80px, snaps back fast below threshold. Pointer
     capture keeps move/up aimed at the root; every path cleans up. */
  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (expiredRef.current) return
    if (event.pointerType === "mouse" && event.button !== 0) return
    dragRef.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      dx: 0,
      locked: false,
      cancelled: false,
    }
    holdRef.current = true
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      /* capture is best-effort (e.g. synthetic pointer ids in tests) */
    }
    pause()
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (!drag || drag.id !== event.pointerId) return
    const dx = event.clientX - drag.x
    const dy = event.clientY - drag.y
    if (!drag.locked) {
      if (Math.hypot(dx, dy) <= SWIPE_LOCK_PX) return
      drag.locked = true
      if (Math.abs(dy) > Math.abs(dx)) drag.cancelled = true
    }
    if (drag.locked && !drag.cancelled) {
      drag.dx = dx
      setDragging(true)
      setDragX(dx)
    }
  }

  function endDrag(commit: boolean) {
    const drag = dragRef.current
    if (!drag) return
    dragRef.current = null
    holdRef.current = false
    setDragging(false)
    if (!drag.cancelled && commit && Math.abs(drag.dx) >= SWIPE_THRESHOLD) {
      // Committed: keep the finger position while the fade-out runs.
      expire()
      return
    }
    // Below threshold, cancelled, or pointer cancelled: snap back.
    setDragX(0)
    if (!hoverRef.current) resume()
  }

  if (gone) return null

  return (
    <div
      data-slot="ephemeral-message"
      data-swiping={dragging || undefined}
      data-held={held || undefined}
      data-expiring={fading || undefined}
      tabIndex={0}
      role="status"

      onMouseEnter={() => {
        hoverRef.current = true
        pause()
      }}
      onMouseLeave={() => {
        hoverRef.current = false
        if (!holdRef.current) resume()
      }}
      onFocus={pause}
      onBlur={resume}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => endDrag(true)}
      onPointerCancel={() => endDrag(false)}
      style={{
        transform: `translateX(${dragX}px)`,
        transition: dragging
          ? "opacity 300ms var(--ease-exit)"
          : "transform 180ms var(--ease-snappy), opacity 300ms var(--ease-exit)",
      }}
      className={cn(
        "relative overflow-hidden rounded-lg bg-secondary px-3 py-2.5 text-sm font-normal text-foreground shadow-[var(--shadow-surface)] outline-none [touch-action:pan-y] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
        fading ? "opacity-0" : "opacity-100",
        className,
      )}
    >
      <span className="block">{children ?? text}</span>
      <span className="sr-only">{held && !fading ? "Paused while held. " : ""}</span>
      <span
        aria-hidden
        ref={trackRef}
        className="absolute inset-x-0 bottom-0 block h-0.5 bg-border/40"
      >
        <span
          ref={barRef}
          className="block h-full bg-brand"
          style={{
            width: `${progress}%`,
            transitionProperty: "width",
            transitionDuration: `${transitionMs}ms`,
            transitionTimingFunction: "linear",
          }}
        />
      </span>
    </div>
  )
}

export { EphemeralMessage }
