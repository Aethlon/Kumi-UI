import * as React from "react"
import { FlagIcon as Flag, SearchIcon as MagnifyingGlass } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

interface ExtractionField {
  id: string
  field: string
  value: string
  sourceExcerpt: string
  confidence: number
}

function ExtractionReview({
  fields,
  title = "Extraction review",
  subtitle,
  showTelemetry = true,
  onFlag,
  className,
}: {
  fields: ExtractionField[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onFlag?: (id: string, flagged: boolean) => void
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState(fields[0]?.id ?? "")
  const [flagged, setFlagged] = React.useState<Record<string, boolean>>({})

  const active = fields.find((f) => f.id === selectedId) ?? fields[0]
  const flaggedCount = Object.values(flagged).filter(Boolean).length
  const avgConfidence =
    fields.length > 0
      ? Math.round((fields.reduce((s, f) => s + f.confidence, 0) / fields.length) * 100)
      : 0

  return (
    <AgentSurface
      data-slot="extraction-review"
      aria-label={title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<MagnifyingGlass size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={flaggedCount > 0 ? "waiting" : "done"}
            label={flaggedCount > 0 ? `${flaggedCount} Flagged` : "Verified"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Fields", value: fields.length },
            { label: "Avg Score", value: `${avgConfidence}%` },
            { label: "Flagged", value: flaggedCount },
          ]}
        />
      ) : null}

      <ul className="s02-list-in grid gap-1.5">
        {fields.map((item) => {
          const isSelected = item.id === active?.id
          const isFlagged = Boolean(flagged[item.id])
          const pct = Math.round(item.confidence * 100)
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "flex min-h-11 w-full flex-col gap-1.5 rounded-lg px-3 py-2 text-left transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.995] motion-reduce:transition-none",
                  isSelected
                    ? "bg-muted/80 shadow-[var(--shadow-surface)]"
                    : "bg-muted/35 hover:bg-muted/55",
                )}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <span className="block font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                      {item.field}
                    </span>
                    <span className="block truncate text-sm text-foreground">{item.value}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {isFlagged ? (
                      <Badge variant="default" className="font-dotmatrix text-[0.6rem]">
                        LEARNING
                      </Badge>
                    ) : null}
                    <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                      {pct}%
                    </span>
                  </div>
                </div>
                <Progress value={pct} className="h-0.5" />
              </button>
            </li>
          )
        })}
      </ul>

      {active ? (
        <div
          key={active.id}
          className="s02-overlay-in flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/40 p-3"
        >
          <div className="min-w-0 flex-1">
            <p className="text-micro">Source span</p>
            <p className="mt-1 font-dotmatrix text-xs leading-relaxed text-foreground">
              “{active.sourceExcerpt}”
            </p>
          </div>
          <Button
            size="xs"
            variant={flagged[active.id] ? "default" : "secondary"}
            onClick={() => {
              const next = !flagged[active.id]
              setFlagged((prev) => ({ ...prev, [active.id]: next }))
              onFlag?.(active.id, next)
            }}
            className="min-h-11 gap-1.5"
          >
            <Flag size={12} weight="light" aria-hidden />
            {flagged[active.id] ? "Flagged for training" : "Flag mismatch"}
          </Button>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { ExtractionReview }
export type { ExtractionField }
