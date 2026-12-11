import * as React from "react"

import { GeneratedListCard, type GeneratedListItem } from "@kumi/ui/generated-list-card"

interface ListSet {
  title: string
  tone: "sky" | "emerald" | "violet"
  items: GeneratedListItem[]
  tokens: number
  latencyMs: number
}

const SETS: ListSet[] = [
  {
    title: "Weekend trip packing list",
    tone: "sky",
    tokens: 386,
    latencyMs: 940,
    items: [
      { id: "passport", label: "Passport and documents", detail: "Essential" },
      { id: "layers", label: "Lightweight layers", detail: "3 pcs" },
      { id: "shoes", label: "Walking shoes, broken in", detail: "Carry-on" },
      { id: "charger", label: "Portable charger", detail: "20k mAh" },
    ],
  },
  {
    title: "Launch checklist — landing page",
    tone: "emerald",
    tokens: 512,
    latencyMs: 1210,
    items: [
      { id: "hero", label: "Draft hero copy", detail: "Ready" },
      { id: "shots", label: "Capture product screenshots", detail: "6 frames" },
      { id: "pricing", label: "Wire the pricing toggle", detail: "In test" },
      { id: "changelog", label: "Publish the changelog post", detail: "Draft" },
    ],
  },
  {
    title: "Reading list — systems design",
    tone: "violet",
    tokens: 298,
    latencyMs: 760,
    items: [
      { id: "ddia", label: "Designing Data-Intensive Applications", detail: "Ch 1–4" },
      { id: "crdt", label: "Papers: CRDTs overview", detail: "2 papers" },
      { id: "seams", label: "Talk: distributed seams", detail: "48 min" },
    ],
  },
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

function GeneratedListCardExample() {
  const [setIndex, setSetIndex] = React.useState(0)
  const [checkedIds, setCheckedIds] = React.useState<string[]>(["passport"])
  const [action, setAction] = React.useState("")

  const set = SETS[setIndex]

  function advance() {
    setSetIndex((index) => (index + 1) % SETS.length)
    setCheckedIds([])
  }

  const loop = useLivingLoop(advance)

  function regenerate() {
    loop.handOver()
    advance()
    setAction("Regenerated — new set staggered in")
  }

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <GeneratedListCard
        title={set.title}
        badgeLabel="Generated"
        tone={set.tone}
        items={set.items}
        checkedIds={checkedIds}
        onCheckedChange={(_item, _checked, next) => {
          loop.handOver()
          setCheckedIds(next)
        }}
        onCopyAll={(labels) => {
          loop.handOver()
          setAction(`Copied ${labels.length} item${labels.length === 1 ? "" : "s"} — checked first, else all`)
        }}
        onRegenerate={regenerate}
        model="Kumi-1"
        tokens={set.tokens}
        latencyMs={set.latencyMs}
        generation={setIndex + 1}
        cycleKey={setIndex}
      />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {action ? action.toUpperCase() : "CHECK ROWS, COPY ALL, OR REGENERATE FOR THE NEXT SET"}
      </p>
    </div>
  )
}

export { GeneratedListCardExample }
export default GeneratedListCardExample
