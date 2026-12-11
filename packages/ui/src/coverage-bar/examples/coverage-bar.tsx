import * as React from "react"

import { CoverageBar } from "@kumi/ui/coverage-bar"

const LOOP_MS = 2600

const PERCENTS = [84, 64, 96, 52] as const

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

export function CoverageBarExample() {
  const [percent, setPercent] = React.useState(84)
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % PERCENTS.length
      setPercent(PERCENTS[stepRef.current] ?? 84)
    }, LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  return (
    <div
      className="grid w-full max-w-md gap-4"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={() => setAuto(false)}
    >
      <CoverageBar percent={percent} coveredLines={1240} totalLines={1476} />
      <CoverageBar label="Statement coverage" percent={52} />
    </div>
  )
}

export default CoverageBarExample
