import * as React from "react"

import { CoverageCard } from "@kumi/ui/coverage-card"

const FILES = [
  { name: "src/cart.ts", percent: 94 },
  { name: "src/checkout.ts", percent: 61 },
  { name: "src/api/client.ts", percent: 78 },
  { name: "src/util/format.ts", percent: 100 },
]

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

export function CoverageCardExample() {
  const [worstFirst, setWorstFirst] = React.useState(false)
  const [auto, setAuto] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const reduced = useReducedMotion()

  React.useEffect(() => {
    if (!auto || paused || reduced) return
    const id = window.setInterval(() => setWorstFirst((value) => !value), LOOP_MS)
    return () => window.clearInterval(id)
  }, [auto, paused, reduced])

  const sorted = [...FILES].sort((a, b) => (worstFirst ? a.percent - b.percent : b.percent - a.percent))
  return (
    <div
      className="grid w-full max-w-md gap-4"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onClickCapture={() => setAuto(false)}
    >
      <CoverageCard coveredLines={1240} totalLines={1476} files={sorted} />
      <CoverageCard title="No data yet" files={[]} />
    </div>
  )
}

export default CoverageCardExample
