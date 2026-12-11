import * as React from "react"

import { GenerationGrid } from "@kumi/ui/generation-grid"
import { useDemoValues } from "@kumi/ui/playground"

type Values = { loading: boolean }

const SELECTION_CYCLE: readonly (string | null)[] = ["g1", "g2", "g3", "g4", null]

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

function GenerationGridExample() {
  const v = useDemoValues<Values>("generation-grid")
  const indexRef = React.useRef(0)
  const [selectedId, setSelectedId] = React.useState<string | null>("g1")
  const [action, setAction] = React.useState("")
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % SELECTION_CYCLE.length
    setSelectedId(SELECTION_CYCLE[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 flex-col gap-3">
      <GenerationGrid
        selectedId={selectedId}
        loadingCount={v.loading ? 2 : 0}
        onSelect={(id) => {
          loop.handOver()
          setSelectedId(id)
        }}
        onUpscale={(id) => {
          loop.handOver()
          setAction(`Upscaling ${id} at 2×`)
        }}
        onVary={(id) => {
          loop.handOver()
          setAction(`Varying ${id} — new seed queued`)
        }}
        onDownload={(id) => {
          loop.handOver()
          setAction(`Downloaded ${id}.png`)
        }}
      />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {action ? action.toUpperCase() : "CLICK A CARD TO SELECT IT OR TRIGGER AN ACTION"}
      </p>
    </div>
  )
}

export { GenerationGridExample }
export default GenerationGridExample
