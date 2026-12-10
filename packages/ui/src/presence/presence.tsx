import { cloneElement, isValidElement, useEffect, useRef, useState } from "react"

import { cn } from "@kumi/utils"

import { presenceVariants, type PresenceVariantProps } from "./presence.variants"
import type { PresencePhase, PresenceProps } from "./presence.types"

/* Read the user preference once on the client and follow it live afterwards.
   The initializer stays false during SSR so the markup never depends on the
   media query. */
function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    try {
      return (
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener?.("change", update)
    return () => query.removeEventListener?.("change", update)
  }, [])

  return reduced
}

type CloneableProps = {
  className?: string
  style?: React.CSSProperties
  "data-presence-state"?: PresencePhase
  "data-presence-effect"?: string
  "aria-hidden"?: boolean
}

function Presence({
  present,
  children,
  initial = true,
  duration = 200,
  exitDuration,
  keepMounted = false,
  effect,
  onEnterComplete,
  onExitComplete,
}: PresenceProps & PresenceVariantProps) {
  const reduced = usePrefersReducedMotion()
  const reducedRef = useRef(reduced)
  reducedRef.current = reduced

  const [mounted, setMounted] = useState(present)
  const [phase, setPhase] = useState<PresencePhase>(present ? (initial ? "entering" : "entered") : "exited")
  const timers = useRef<number[]>([])
  const callbacks = useRef({ onEnterComplete, onExitComplete })
  callbacks.current = { onEnterComplete, onExitComplete }

  // Every scheduled phase completion, so a re-toggle can cancel the old ones
  // and the exit animation always finishes (or is discarded) before unmount.
  function clearTimers() {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    timers.current = []
  }

  useEffect(() => clearTimers, [])

  const previousPresent = useRef(present)

  useEffect(() => {
    const isReduced = reducedRef.current
    const run = (fn: () => void, delay: number) => {
      const timer = window.setTimeout(fn, Math.max(0, delay))
      timers.current.push(timer)
    }
    // Initial mount: only schedule the enter completion, never a spurious exit.
    if (previousPresent.current === present) {
      if (!present) return
      run(() => setPhase("entered"), isReduced ? 0 : 16)
      run(() => callbacks.current.onEnterComplete?.(), isReduced ? 0 : duration + 16)
      return
    }
    // Re-toggling mid-animation restarts cleanly from the current phase.
    clearTimers()
    previousPresent.current = present
    if (present) {
      setMounted(true)
      setPhase((current) => (current === "entered" ? current : "entering"))
      run(() => setPhase("entered"), isReduced ? 0 : 16)
      run(() => callbacks.current.onEnterComplete?.(), isReduced ? 0 : duration + 16)
    } else {
      setPhase((current) => (current === "exited" ? current : "exiting"))
      // Exit runs ~1.5x faster than enter unless a duration is pinned.
      const exitMs = isReduced ? 0 : (exitDuration ?? Math.round(duration / 1.5))
      run(() => {
        setPhase("exited")
        if (!keepMounted) setMounted(false)
        callbacks.current.onExitComplete?.()
      }, exitMs)
    }
    // Re-run only when presence flips; durations/callbacks read via refs/closure at flip time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [present])

  if (!mounted && !keepMounted) return null
  if (!keepMounted && phase === "exited") return null

  const resolvedDuration =
    effect === "none" || reduced
      ? 0
      : phase === "exiting"
        ? (exitDuration ?? Math.round(duration / 1.5))
        : duration
  const transitionStyle: React.CSSProperties = {
    transitionDuration: `${resolvedDuration}ms`,
    transitionTimingFunction:
      phase === "exiting" ? "var(--ease-exit)" : "var(--ease-smooth)",
  }
  const content = typeof children === "function" ? children(phase) : children

  if (isValidElement(content)) {
    const element = content as React.ReactElement<CloneableProps>
    return cloneElement(element, {
      "data-presence-state": phase,
      "data-presence-effect": effect ?? "fade",
      "aria-hidden": element.props["aria-hidden"] ?? (phase === "exited" ? true : undefined),
      className: cn(presenceVariants({ effect, phase }), element.props.className),
      style: { ...transitionStyle, ...element.props.style },
    })
  }

  return (
    <div
      data-slot="presence"
      data-presence-state={phase}
      data-presence-effect={effect ?? "fade"}
      className={presenceVariants({ effect, phase })}
      style={transitionStyle}
    >
      {content}
    </div>
  )
}

export { Presence }
