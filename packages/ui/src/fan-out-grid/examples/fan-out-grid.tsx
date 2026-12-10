import * as React from "react"

import { FanOutGrid, type FanOutTask } from "@kumi/ui/fan-out-grid"

const SHARDS = Array.from({ length: 24 }, (_, idx) => ({
  id: `shard-${idx + 1}`,
  label: `shard-${String(idx + 1).padStart(2, "0")}`,
  worker: `worker-${(idx % 4) + 1}`,
  duration: idx < 16 ? `${(0.6 + (idx % 5) * 0.3).toFixed(1)}s` : undefined,
}))

function baseStatus(index: number): FanOutTask["status"] {
  if (index < 14) return "done"
  if (index === 14) return "failed"
  if (index < 17) return "retrying"
  return "queued"
}

const LOOP_MS = 2600

/* Calm autoplay: cycles state every ~2.6s, pauses on hover/focus, hands over
   permanently on interaction, and never runs under reduced motion. */
function useLivingLoop(tick: () => void) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  React.useEffect(() => {
    tickRef.current = tick
  })
  React.useEffect(() => {
    if (paused || handedOver) return
    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null
    if (media?.matches) return
    const timer = window.setInterval(() => tickRef.current(), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [paused, handedOver])
  return {
    handOver: () => setHandedOver(true),
    loopProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function FanOutGridDemo() {
  const [activeIndex, setActiveIndex] = React.useState(17)
  const { handOver, loopProps } = useLivingLoop(() => {
    setActiveIndex((current) => (current + 1) % SHARDS.length)
  })

  const tasks: FanOutTask[] = SHARDS.map((shard, index) => ({
    ...shard,
    status: index === activeIndex ? "running" : baseStatus(index),
  }))

  return (
    <div
      className="flex w-full flex-col gap-3"
      {...loopProps}
      onClickCapture={handOver}
    >
      <FanOutGrid tasks={tasks} cost="$0.24" eta="9s left" />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Running shard {activeIndex + 1} / {SHARDS.length} · click a cell to hold
      </p>
    </div>
  )
}
