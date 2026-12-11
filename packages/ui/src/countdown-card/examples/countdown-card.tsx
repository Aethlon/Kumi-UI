import * as React from "react"

import { CountdownCard } from "@kumi/ui/countdown-card"

const OFFSETS = [2 * 60_000 + 35_000, 95_000, 45_000] as const

const LOOP_MS = 2600

function useReducedMotion() {
  const [reduced, setReduced] = React.useState<boolean>(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  )
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    mq.addEventListener?.("change", onChange)
    return () => mq.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

export default function CountdownCardExample() {
  const [target, setTarget] = React.useState(() => Date.now() + (OFFSETS[0] ?? 0))
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % OFFSETS.length
      setTarget(Date.now() + (OFFSETS[stepRef.current] ?? 0))
    }, LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  return (
    <div
      className="flex w-full max-w-xl flex-col items-start gap-3"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={() => setAuto(false)}
    >
      <CountdownCard key={target} label="Launch window" target={target} durationMs={OFFSETS[0]} />
    </div>
  )
}
