import * as React from "react"

import { SplitDiff } from "@kumi/ui/split-diff"

const SAMPLES = [
  {
    filename: "src/theme.ts",
    oldCode: 'export const font = "instrument-sans"\nexport const radius = 8',
    newCode: 'export const font = "inter"\nexport const telemetry = "openmono"\nexport const radius = 8',
  },
  {
    filename: "src/motion.ts",
    oldCode: "export const easeSnappy = {\n  duration: 0.12,\n  ease: [0.25, 1, 0.5, 1],\n}",
    newCode: "export const easeSnappy = {\n  duration: 0.25,\n  ease: [0.25, 1, 0.5, 1],\n  note: 'eased tween only',\n}",
  },
] as const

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
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function SplitDiffDemo() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setIndex((value) => value + 1)
  })
  const sample = SAMPLES[index % SAMPLES.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-3xl flex-col gap-3">
      <SplitDiff filename={sample.filename} oldCode={sample.oldCode} newCode={sample.newCode} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {sample.filename}
      </p>
    </div>
  )
}
