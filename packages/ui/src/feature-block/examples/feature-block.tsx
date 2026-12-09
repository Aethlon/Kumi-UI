import * as React from "react"

import { ChartLine, Lightning, ShieldCheck, Stack } from "@phosphor-icons/react"

import { FeatureBlock, type FeatureBlockItem } from "@kumi/ui/feature-block"
import { cn } from "@kumi/utils"

const FEATURES: readonly FeatureBlockItem[] = [
  {
    id: "streaming",
    icon: <Lightning size={20} weight="light" aria-hidden />,
    title: "Streaming-ready",
    description: "Runs stream in real time with no polling delay.",
  },
  {
    id: "guarded",
    icon: <ShieldCheck size={20} weight="light" aria-hidden />,
    title: "Guarded by default",
    description: "Every run passes approval gates before it ships.",
  },
  {
    id: "composed",
    icon: <Stack size={20} weight="light" aria-hidden />,
    title: "Composed from primitives",
    description: "Matte surfaces and hairline rings, token-driven throughout.",
  },
  {
    id: "telemetry",
    icon: <ChartLine size={20} weight="light" aria-hidden />,
    title: "Telemetry you can read",
    description: "Counts, costs, and traces surface beside the work.",
  },
]

const COLUMN_OPTIONS = [
  { value: "2", label: "2 columns" },
  { value: "3", label: "3 columns" },
  { value: "4", label: "4 columns" },
] as const

type ColumnOption = (typeof COLUMN_OPTIONS)[number]["value"]

export function FeatureBlockExample() {
  const [columns, setColumns] = React.useState<ColumnOption>("3")

  return (
    <div className="flex w-full flex-col gap-4">
      <div role="group" aria-label="Columns" className="flex flex-wrap items-center gap-2">
        {COLUMN_OPTIONS.map((option) => {
          const pressed = columns === option.value
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={pressed}
              onClick={() => setColumns(option.value)}
              className={cn(
                "rounded-lg border border-border/35 px-3 py-1.5 text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                pressed
                  ? "border-border/35 bg-accent text-accent-foreground"
                  : "bg-transparent text-muted-foreground hover:bg-accent/60 hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          )
        })}
      </div>

      <FeatureBlock
        eyebrow="Why Kumi"
        title="Built for agentic work"
        description="Everything a run needs — streaming, gates, primitives, and telemetry — in one quiet section."
        features={FEATURES}
        columns={columns}
      />
    </div>
  )
}

export function FeatureBlockEmptyExample() {
  return (
    <FeatureBlock
      eyebrow="Why Kumi"
      title="No features yet"
      description="Pass an empty features list and the grid is omitted while the heading stays."
      features={[]}
    />
  )
}

export default FeatureBlockExample
