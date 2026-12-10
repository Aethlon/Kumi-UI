import { useState } from "react"

import { SankeyDiagram } from "@kumi/ui/sankey-diagram"

const RUNS = [
  { source: "Search", target: "Done", value: 40 },
  { source: "Search", target: "Review", value: 10 },
  { source: "Draft", target: "Done", value: 25 },
  { source: "Draft", target: "Review", value: 15 },
]

const TOKENS = [
  { source: "Input", target: "Used", value: 62 },
  { source: "Input", target: "Cached", value: 18 },
  { source: "Tools", target: "Used", value: 12 },
  { source: "Tools", target: "Cached", value: 8 },
]

export default function SankeyDiagramDemo() {
  const [view, setView] = useState<"runs" | "tokens">("runs")
  const links = view === "runs" ? RUNS : TOKENS

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Dataset">
        {(["runs", "tokens"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className="rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "runs" ? "Run flow" : "Token flow"}
          </button>
        ))}
      </div>
      <SankeyDiagram links={links} title={view === "runs" ? "Run flow" : "Token flow"} />
    </div>
  )
}
