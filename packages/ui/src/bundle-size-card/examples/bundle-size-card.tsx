import * as React from "react"

import { BundleSizeCard } from "@kumi/ui/bundle-size-card"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const FILES = [
  { name: "main.js", sizeKb: 312, gzipKb: 96 },
  { name: "vendor.js", sizeKb: 428, gzipKb: 138 },
  { name: "charts.js", sizeKb: 164, gzipKb: 52 },
]

export function BundleSizeCardExample() {
  const [preferGzip, setPreferGzip] = React.useState(true)
  const loop = useLivingLoop(() => setPreferGzip((value) => !value))
  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <BundleSizeCard totalKb={904} gzipKb={286} files={FILES} preferGzip={preferGzip} />
      <BundleSizeCard title="No breakdown" totalKb={184} gzipKb={61} />
    </div>
  )
}

export default BundleSizeCardExample
