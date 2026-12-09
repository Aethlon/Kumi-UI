import * as React from "react"
import { Flag } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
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
  onFlag,
  className,
}: {
  fields: ExtractionField[]
  title?: string
  onFlag?: (id: string, flagged: boolean) => void
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState(fields[0]?.id ?? "")
  const [flagged, setFlagged] = React.useState<Record<string, boolean>>({})

  const active = fields.find((f) => f.id === selectedId) ?? fields[0]

  return (
    <section
      data-slot="extraction-review"
      aria-label={title}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {Object.values(flagged).filter(Boolean).length} FLAGGED
        </span>
      </div>

      <ul className="grid gap-1.5">
        {fields.map((item) => {
          const isSelected = item.id === active?.id
          const isFlagged = Boolean(flagged[item.id])
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isSelected
                    ? "bg-muted/75 shadow-[var(--shadow-surface)]"
                    : "bg-muted/35 hover:bg-muted/55",
                )}
              >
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
                    {Math.round(item.confidence * 100)}%
                  </span>
                </div>
              </button>
            </li>
          )
        })}
      </ul>

      {active ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/40 p-3">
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
            className="gap-1.5"
          >
            <Flag size={12} weight="light" aria-hidden />
            {flagged[active.id] ? "Flagged for training" : "Flag mismatch"}
          </Button>
        </div>
      ) : null}
    </section>
  )
}

export { ExtractionReview }
export type { ExtractionField }
