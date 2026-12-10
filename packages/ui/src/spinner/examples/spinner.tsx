import { useEffect, useRef, useState } from "react"

import { Spinner } from "@kumi/ui/spinner"
import { useDemoValues } from "@kumi/ui/playground"

type SpinnerValues = { size: "sm" | "default" | "lg" | "xl" }

const SIZE_CLASS: Record<SpinnerValues["size"], string> = {
  sm: "size-3",
  default: "size-4",
  lg: "size-6",
  xl: "size-8",
}

const PHASES = ["Indexing relays", "Merging traces", "Verifying output"] as const

/* Living preview: calm autoplay of the primary state. Pauses on hover/focus,
   hands over permanently on the first interaction, static under reduced
   motion. */
function useCalmLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? true
      : !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )
  const stepRef = useRef(step)
  stepRef.current = step

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  useEffect(() => {
    if (paused || held || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, held, reduced, intervalMs])

  return {
    "data-autoplay": held ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: () => setPaused(false),
    onPointerDownCapture: () => setHeld(true),
    onKeyDownCapture: () => setHeld(true),
  } as const
}

export default function SpinnerDemo() {
  const v = useDemoValues<SpinnerValues>("spinner")
  const [phaseIndex, setPhaseIndex] = useState(0)
  const loop = useCalmLoop(() => setPhaseIndex((current) => (current + 1) % PHASES.length))

  return (
    <div {...loop} className="flex w-full max-w-sm flex-col gap-2">
      <div className="flex items-center gap-4">
        <Spinner className={SIZE_CLASS[v.size]} />
        <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {PHASES[phaseIndex]}
        </span>
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {v.size.toUpperCase()}
        </span>
      </div>
      <div
        aria-hidden="true"
        className="h-px w-full overflow-hidden rounded-full bg-muted"
        data-phase={phaseIndex}
      >
        <span
          className="block h-px rounded-full bg-brand transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ width: `${((phaseIndex + 1) / PHASES.length) * 100}%` }}
        />
      </div>
    </div>
  )
}
