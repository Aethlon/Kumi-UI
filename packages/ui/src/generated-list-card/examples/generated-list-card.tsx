import * as React from "react"

import { GeneratedListCard, type GeneratedListItem } from "@kumi/ui/generated-list-card"
import { Button } from "@kumi/ui/button"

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

function GeneratedListCardExample() {
  const [setIndex, setSetIndex] = React.useState(0)
  const [checkedIds, setCheckedIds] = React.useState<string[]>(["passport"])
  const [showEmpty, setShowEmpty] = React.useState(false)
  const [action, setAction] = React.useState("")

  const set = SETS[setIndex]

  function regenerate() {
    setSetIndex((index) => (index + 1) % SETS.length)
    setCheckedIds([])
    setShowEmpty(false)
    setAction("Regenerated — new set staggered in")
  }

  return (
    <div className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <GeneratedListCard
        title={set.title}
        badgeLabel="Generated"
        tone={set.tone}
        items={showEmpty ? [] : set.items}
        checkedIds={checkedIds}
        onCheckedChange={(_item, _checked, next) => setCheckedIds(next)}
        onCopyAll={(labels) => setAction(`Copied ${labels.length} item${labels.length === 1 ? "" : "s"} — checked first, else all`)}
        onRegenerate={regenerate}
        model="Kumi-1"
        tokens={set.tokens}
        latencyMs={set.latencyMs}
        generation={setIndex + 1}
        cycleKey={setIndex}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={regenerate}>
          Next set
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => setCheckedIds([])}>
          Clear checks
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          aria-pressed={showEmpty}
          onClick={() => setShowEmpty((value) => !value)}
        >
          {showEmpty ? "Show items" : "Empty state"}
        </Button>
      </div>
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {action ? action.toUpperCase() : "CHECK ROWS, COPY ALL, OR REGENERATE FOR THE NEXT SET"}
      </p>
    </div>
  )
}

export { GeneratedListCardExample }
export default GeneratedListCardExample
