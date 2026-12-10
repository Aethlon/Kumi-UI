import { useEffect, useRef, useState } from "react"

import { Button } from "@kumi/ui/button"
import { Sparkles } from "@kumi/ui/sparkles"

const DENSITIES = [0.6, 1, 1.4] as const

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

export default function SparklesDemo() {
  const [densityIndex, setDensityIndex] = useState(1)
  const loop = useCalmLoop(() =>
    setDensityIndex((current) => (current + 1) % DENSITIES.length),
  )
  const density = DENSITIES[densityIndex]

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-2">
      <Sparkles
        count={40}
        density={density}
        className="w-full rounded-2xl bg-card px-6 py-10 text-center shadow-[var(--shadow-card)]"
      >
        <div className="grid justify-items-center gap-3">
          <h3 className="text-lg font-semibold text-foreground">Ready to deploy?</h3>
          <p className="max-w-xs text-sm font-normal text-muted-foreground">
            Ship the run with a quiet field of live sparkles behind the call to action.
          </p>
          <Button>Deploy run</Button>
        </div>
      </Sparkles>
      <span
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Density / {density.toFixed(1)}
      </span>
    </div>
  )
}
