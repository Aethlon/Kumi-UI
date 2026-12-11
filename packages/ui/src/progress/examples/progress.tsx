import * as React from "react"

import { Progress, ProgressLabel, ProgressValue } from "@kumi/ui/progress"
import { useDemoValues } from "@kumi/ui/playground"

type ProgressValues = { value: number }

const STAGES = [62, 38, 74, 45] as const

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

export default function ProgressDemo() {
  const v = useDemoValues<ProgressValues>("progress")
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => {
    setStage((value) => (value + 1) % STAGES.length)
  })

  /* A playground slider change takes over from the autoplay loop. */
  const initialValues = React.useRef(JSON.stringify(v))
  const playgroundTouched = JSON.stringify(v) !== initialValues.current
  const value = playgroundTouched ? v.value : STAGES[stage % STAGES.length]

  return (
    <div {...loop.loopProps} className="grid w-80 max-w-sm gap-6">
      <Progress value={value} className="w-full">
        <ProgressLabel className="font-normal">Indexing</ProgressLabel>
        <ProgressValue className="font-dotmatrix">
          {(_, progressValue) => `${String(progressValue ?? 0)}%`}
        </ProgressValue>
      </Progress>
      <Progress value={value} className="w-full" />
    </div>
  )
}
