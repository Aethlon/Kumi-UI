import { cloneElement, isValidElement, useEffect, useRef, useState } from "react"

import { cn } from "@kumi/utils"

import { presenceVariants, type PresenceVariantProps } from "./presence.variants"
import type { PresencePhase, PresenceProps } from "./presence.types"

function prefersReducedMotion(): boolean {
  try {
    return (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
  } catch {
    return false
  }
}

type CloneableProps = {
  className?: string
  style?: React.CSSProperties
  "data-presence-state"?: PresencePhase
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
  const [mounted, setMounted] = useState(present)
  const [phase, setPhase] = useState<PresencePhase>(present ? (initial ? "entering" : "entered") : "exited")
  const timers = useRef<number[]>([])
  const callbacks = useRef({ onEnterComplete, onExitComplete })
  callbacks.current = { onEnterComplete, onExitComplete }

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((timer) => window.clearTimeout(timer))
  }, [])

  const previousPresent = useRef(present)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    const run = (fn: () => void, delay: number) => {
      const timer = window.setTimeout(fn, Math.max(0, delay))
      timers.current.push(timer)
    }
    // Initial mount: only schedule the enter completion, never a spurious exit.
    if (previousPresent.current === present) {
      if (!present) return
      run(
        () => setPhase("entered"),
        reduced ? 0 : 16,
      )
      run(
        () => callbacks.current.onEnterComplete?.(),
        reduced ? 0 : duration + 16,
      )
      return
    }
    previousPresent.current = present
    if (present) {
      setMounted(true)
      setPhase((current) => (current === "entered" ? current : "entering"))
      run(
        () => setPhase("entered"),
        reduced ? 0 : 16,
      )
      run(
        () => callbacks.current.onEnterComplete?.(),
        reduced ? 0 : duration + 16,
      )
    } else {
      setPhase((current) => (current === "exited" ? current : "exiting"))
      const exitMs = reduced ? 0 : (exitDuration ?? duration)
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

  const resolvedDuration = effect === "none" || prefersReducedMotion() ? 0 : duration
  const transitionStyle: React.CSSProperties = { transitionDuration: `${resolvedDuration}ms` }
  const content = typeof children === "function" ? children(phase) : children

  if (isValidElement(content)) {
    const element = content as React.ReactElement<CloneableProps>
    return cloneElement(element, {
      "data-presence-state": phase,
      className: cn(presenceVariants({ effect, phase }), element.props.className),
      style: { ...transitionStyle, ...element.props.style },
    })
  }

  return (
    <div
      data-slot="presence"
      data-presence-state={phase}
      className={presenceVariants({ effect, phase })}
      style={transitionStyle}
    >
      {content}
    </div>
  )
}

export { Presence }
