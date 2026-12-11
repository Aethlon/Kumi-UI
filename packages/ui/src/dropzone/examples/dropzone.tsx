import * as React from "react"

import { Dropzone, type DropzoneFile } from "@kumi/ui/dropzone"

function stageFiles(progress: number): DropzoneFile[] {
  const done = progress >= 100
  return [
    { id: "f1", name: "trace-eu-west.json", ext: "JSON", size: "1.4 MB", progress: 100, status: "done" },
    done
      ? { id: "f2", name: "architecture-spec.pdf", ext: "PDF", size: "3.8 MB", progress: 100, status: "done" }
      : { id: "f2", name: "architecture-spec.pdf", ext: "PDF", size: "3.8 MB", progress, status: "uploading", eta: "4s left" },
    { id: "f3", name: "spans-corrupt.csv", ext: "CSV", size: "820 KB", progress: 22, status: "error" },
  ]
}

const STAGES = [28, 64, 100] as const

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

export default function DropzoneDemo() {
  const [stage, setStage] = React.useState(0)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setStage(stageRef.current)
  })

  const progress = STAGES[stage]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <Dropzone key={stage} initialFiles={stageFiles(progress)} />
      <p className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        <span
          aria-hidden
          className={`size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none ${
            progress >= 100 ? "bg-rx-emerald" : "bg-rx-sky"
          }`}
        />
        {progress >= 100 ? "UPLOAD / DONE" : `UPLOAD / ${progress}%`}
      </p>
    </div>
  )
}
