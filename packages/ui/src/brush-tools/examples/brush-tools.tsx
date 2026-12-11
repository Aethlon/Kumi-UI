import * as React from "react"

import { BrushTools } from "@kumi/ui/brush-tools"

type ToolState = { size: number; hardness: number; eraser: boolean }

const PRESETS: ToolState[] = [
  { size: 44, hardness: 80, eraser: false },
  { size: 72, hardness: 40, eraser: false },
  { size: 24, hardness: 95, eraser: true },
]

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

export default function BrushToolsDemo() {
  const [current, setCurrent] = React.useState<ToolState>(PRESETS[0])
  const [past, setPast] = React.useState<ToolState[]>([])
  const [future, setFuture] = React.useState<ToolState[]>([])
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % PRESETS.length
    const next = PRESETS[indexRef.current]
    setPast((stack) => [...stack.slice(-9), current])
    setFuture([])
    setCurrent(next)
  })

  function apply(next: ToolState) {
    loop.handOver()
    setPast((stack) => [...stack.slice(-9), current])
    setFuture([])
    setCurrent(next)
  }

  function undo() {
    loop.handOver()
    const previous = past[past.length - 1]
    if (!previous) return
    setPast((stack) => stack.slice(0, -1))
    setFuture((stack) => [current, ...stack])
    setCurrent(previous)
  }

  function redo() {
    loop.handOver()
    const next = future[0]
    if (!next) return
    setFuture((stack) => stack.slice(1))
    setPast((stack) => [...stack, current])
    setCurrent(next)
  }

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <BrushTools
        brushSize={current.size}
        hardness={current.hardness}
        eraser={current.eraser}
        onChange={apply}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        onUndo={undo}
        onRedo={redo}
      />
      <p aria-live="polite" className="mt-3 font-dotmatrix text-xs text-muted-foreground">
        HISTORY {past.length} UNDO · {future.length} REDO
      </p>
    </div>
  )
}
