import * as React from "react"

import { VariantGrid } from "@kumi/ui/variant-grid"
import { useDemoValues } from "@kumi/ui/playground"

type Values = { size: "md" | "sm" }

const CELLS = [
  { id: "42107::Photo", prompt: "origami fox on a sunlit desk" },
  { id: "42107::Anime", prompt: "origami fox, cel-shaded, dusk window light" },
  { id: "90210::Photo", prompt: "origami fox on a sunlit desk, tighter crop" },
  { id: "90210::3D", prompt: "origami fox, soft 3D render on warm paper" },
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
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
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

function VariantGridExample() {
  const v = useDemoValues<Values>("variant-grid")
  const [index, setIndex] = React.useState(0)
  const [selected, setSelected] = React.useState<string>(CELLS[0].id)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % CELLS.length
    setIndex(stageRef.current)
    setSelected(CELLS[stageRef.current]?.id ?? "")
  })
  const cell = CELLS[index % CELLS.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <VariantGrid
        prompt={cell?.prompt}
        size={v.size}
        selectedId={selected}
        onSelect={(next) => setSelected(next.id)}
      />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        <span key={selected} className="s02-overlay-in">
          {selected
            ? `CHOSEN ${selected.replace("::", " · ").toUpperCase()}`
            : "PICK A CELL — ROWS ARE SEEDS, COLUMNS ARE STYLES"}
        </span>
      </p>
    </div>
  )
}

export { VariantGridExample }
export default VariantGridExample
