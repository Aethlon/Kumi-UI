import * as React from "react"

import { cn } from "@/lib/utils"

const FADE_MS = 300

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

  const trackRef = React.useRef<HTMLSpanElement>(null)
  const barRef = React.useRef<HTMLSpanElement>(null)
  const expireTimerRef = React.useRef<number | undefined>(undefined)
  const unmountTimerRef = React.useRef<number | undefined>(undefined)
  const frameRef = React.useRef<number | undefined>(undefined)
  const remainingRef = React.useRef(durationMs)
  const segmentStartRef = React.useRef(0)
  const pausedRef = React.useRef(false)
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
    if (reducedRef.current || remainingRef.current <= 0) {
      schedule(remainingRef.current)
      return
    }
    setTransitionMs(remainingRef.current)
    segmentStartRef.current = Date.now()
    animateProgressToZero()
    schedule(remainingRef.current)
  }

  if (gone) return null

  return (
    <div
      data-slot="ephemeral-message"
      role="status"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={resume}
      className={cn(
        "relative overflow-hidden rounded-lg bg-secondary px-3 py-2.5 text-sm font-normal text-foreground shadow-[var(--shadow-surface)] transition-opacity duration-300 ease-[var(--ease-snappy)]",
        fading ? "opacity-0" : "opacity-100",
        className,
      )}
    >
      <span className="block">{children ?? text}</span>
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
