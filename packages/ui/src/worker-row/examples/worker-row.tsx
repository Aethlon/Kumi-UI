import * as React from "react"

import { Button } from "@kumi/ui/button"
import { WorkerRow } from "@kumi/ui/worker-row"
import type { WorkerStatusValue } from "@kumi/ui/worker-row"

interface DemoWorker {
  name: string
  role: string
  task: string
  progress?: number
  meta: string
}

const WORKERS: DemoWorker[] = [
  { name: "Builder", role: "Implementation", task: "settings.tsx · wiring toggles", progress: 62, meta: "03:12" },
  { name: "Explorer", role: "Repository analysis", task: "mapping call graph", progress: 28, meta: "01:04" },
  { name: "Reviewer", role: "Validation", task: "queued for handoff", meta: "—" },
]

/* Living example: moves the selection down the roster every 2.6s, pauses on
   hover/focus, hands over on interaction, and parks under reduced motion. */
function useLivingLoop(advance: () => void, intervalMs = 2600) {
  const [hovered, setHovered] = React.useState(false)
  const [focused, setFocused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const advanceRef = React.useRef(advance)

  React.useEffect(() => {
    advanceRef.current = advance
  })

  React.useEffect(() => {
    if (handedOver || hovered || focused || typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => advanceRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [handedOver, hovered, focused, intervalMs])

  return {
    handOver: () => setHandedOver(true),
    bind: {
      onPointerEnter: () => setHovered(true),
      onPointerLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: () => setFocused(false),
      onClickCapture: () => setHandedOver(true),
    },
  }
}

export default function WorkerRowExample() {
  const [selected, setSelected] = React.useState(WORKERS[0].name)
  const [paused, setPaused] = React.useState(false)
  const loop = useLivingLoop(() => {
    setSelected((current) => {
      const index = WORKERS.findIndex((worker) => worker.name === current)
      return WORKERS[(index + 1) % WORKERS.length].name
    })
  })

  function statusFor(worker: DemoWorker): WorkerStatusValue {
    if (worker.name === selected && paused) return "paused"
    if (worker.name === "Reviewer") return "queued"
    return "running"
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3" {...loop.bind}>
      <div className="flex flex-col gap-1 rounded-2xl border border-border/35 bg-card p-2">
        {WORKERS.map((worker) => (
          <WorkerRow
            key={worker.name}
            name={worker.name}
            role={worker.role}
            task={worker.task}
            progress={worker.progress}
            meta={worker.meta}
            status={statusFor(worker)}
            selected={selected === worker.name}
            onSelect={setSelected}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          Selected · {selected}
        </p>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          className="min-h-11 sm:min-h-7"
        >
          {paused ? "Resume selected" : "Pause selected"}
        </Button>
      </div>
    </div>
  )
}
