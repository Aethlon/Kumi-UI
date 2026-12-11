import * as React from "react"

import { GenerationCard } from "@kumi/ui/generation-card"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  variant: "default" | "quiet"
  tone: "sky" | "emerald" | "violet" | "amber" | "rose"
}

type Phase = {
  status: "ready" | "loading" | "failed"
  progress: number
  selected: boolean
}

const PHASES: readonly Phase[] = [
  { status: "ready", progress: 100, selected: true },
  { status: "loading", progress: 45, selected: false },
  { status: "ready", progress: 100, selected: false },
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

function GenerationCardExample() {
  const v = useDemoValues<Values>("generation-card")
  const phaseRef = React.useRef(0)
  const [status, setStatus] = React.useState<Phase["status"]>("ready")
  const [selected, setSelected] = React.useState(true)
  const [progress, setProgress] = React.useState(100)
  const [action, setAction] = React.useState("")
  const [engaged, setEngaged] = React.useState(false)

  const loop = useLivingLoop(() => {
    phaseRef.current = (phaseRef.current + 1) % PHASES.length
    const next = PHASES[phaseRef.current]
    setStatus(next.status)
    setProgress(next.progress)
    setSelected(next.selected)
  })

  function handOver() {
    loop.handOver()
    setEngaged(true)
  }

  React.useEffect(() => {
    if (!engaged || status !== "loading") return
    const id = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          window.clearInterval(id)
          setStatus("ready")
          return 100
        }
        return p + 20
      })
    }, 450)
    return () => window.clearInterval(id)
  }, [engaged, status])

  function regenerate() {
    handOver()
    setProgress(0)
    setStatus("loading")
    setAction("Regenerating…")
  }

  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm min-w-0 flex-col gap-3">
      <GenerationCard
        prompt="paper origami fox on a sunlit desk, soft shadows"
        seed={42107}
        model="Illustrious XL"
        styleLabel="Photographic"
        variant={v.variant}
        tone={v.tone}
        status={status}
        progress={progress}
        selected={selected}
        onSelect={() => {
          handOver()
          setSelected((s) => !s)
        }}
        onUpscale={() => {
          handOver()
          setAction("Upscale queued — 2× (2048px)")
        }}
        onVary={regenerate}
        onDownload={() => {
          handOver()
          setAction("Download started: seed-42107.png")
        }}
      />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {action ? action.toUpperCase() : "CLICK THE IMAGE TO SELECT — ICONS UPSCALE / VARY / DOWNLOAD"}
      </p>
    </div>
  )
}

export { GenerationCardExample }
export default GenerationCardExample
