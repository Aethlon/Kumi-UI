import { useState } from "react"

import { VennDiagram } from "@kumi/ui/venn-diagram"

const TEAMS = [
  { label: "Search", value: 100 },
  { label: "Draft", value: 80 },
  { label: "Review", value: 60 },
]

const PAIR = [
  { label: "Ember", value: 120 },
  { label: "Lite", value: 90 },
]

export default function VennDiagramDemo() {
  const [view, setView] = useState<"teams" | "pair">("teams")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Dataset">
        {(["teams", "pair"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className="rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "teams" ? "Three sets" : "Two sets"}
          </button>
        ))}
      </div>
      {view === "teams" ? (
        <VennDiagram sets={TEAMS} title="Tool overlap" overlap={30} allOverlap={10} />
      ) : (
        <VennDiagram sets={PAIR} title="Model overlap" overlap={42} />
      )}
    </div>
  )
}
