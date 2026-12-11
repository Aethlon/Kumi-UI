import * as React from "react"
import { ClockCounterClockwiseIcon as ClockCounterClockwise } from "@kumi/icons"

import { AuditCardPro } from "../audit-card-pro/audit-card-pro"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { auditTrailVariants, type AuditTrailVariantProps } from "./audit-trail.variants"
import type { AuditTrailEntry, AuditTrailKind, AuditTrailProps } from "./audit-trail.types"

type AuditTrailFilter = "all" | AuditTrailKind

const FILTERS: { value: AuditTrailFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "creation", label: "Created" },
  { value: "change", label: "Changed" },
  { value: "export", label: "Exported" },
  { value: "approval", label: "Approved" },
  { value: "flag", label: "Flagged" },
  { value: "system", label: "System" },
]

const KIND_DOT: Record<AuditTrailKind, string> = {
  creation: "bg-brand",
  change: "bg-rx-sky",
  export: "bg-rx-violet",
  approval: "bg-rx-emerald",
  flag: "bg-rx-rose",
  system: "bg-muted-foreground",
}

function AuditTrail({
  title = "Audit trail",
  description,
  entries,
  className,
  variant,
  size,
  ...props
}: AuditTrailProps & AuditTrailVariantProps) {
  const [filter, setFilter] = React.useState<AuditTrailFilter>("all")
  const [showAll, setShowAll] = React.useState(false)

  const filtered =
    filter === "all" ? entries : entries.filter((entry) => (entry.kind ?? "change") === filter)
  const visible = showAll ? filtered : filtered.slice(0, 5)
  const hiddenCount = filtered.length - visible.length

  return (
    <div
      data-slot="audit-trail"
      className={cn(auditTrailVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
          <ClockCounterClockwise size={18} weight="light" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-foreground">{title}</h3>
          {description ? (
            <p className="mt-0.5 text-xs font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {entries.length} ENTRIES
        </span>
      </div>

      <div className="flex flex-wrap gap-1" role="group" aria-label="Filter audit entries by kind">
        {FILTERS.map((item) => (
          <Button
            key={item.value}
            type="button"
            size="xs"
            variant={filter === item.value ? "secondary" : "ghost"}
            aria-pressed={filter === item.value}
            onClick={() => {
              setFilter(item.value)
              setShowAll(false)
            }}
            className="min-h-11 font-dotmatrix text-[0.7rem] transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-8"
          >
            {item.label.toUpperCase()}
          </Button>
        ))}
      </div>

      {visible.length > 0 ? (
        <ol className="s02-list-in relative flex flex-col gap-3">
          {visible.map((entry: AuditTrailEntry, index: number) => (
            <li key={entry.id} className="relative flex min-w-0 gap-3 pl-0">
              {/* Center-to-center connector: dot is mt-4 size-[11px], so its center is 21.5px down / 5.5px right of the row edge; +0.75rem crosses the gap-3 row gap. */}
              {index < visible.length - 1 ? (
                <span aria-hidden data-rail className="absolute top-[21.5px] left-[5px] h-[calc(100%+0.75rem)] w-px bg-border/50" />
              ) : null}
              <span
                aria-hidden
                className={cn(
                  "relative z-10 mt-4 size-[11px] shrink-0 rounded-full ring-2 ring-card transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  KIND_DOT[entry.kind ?? "change"],
                )}
              />
              <div className="min-w-0 flex-1">
                <AuditCardPro
                  actor={entry.actor}
                  action={entry.action}
                  target={entry.target}
                  timestamp={entry.timestamp}
                  hash={entry.hash ?? "sha256 · pending"}
                  status={entry.status}
                  location={entry.location}
                  variant="muted"
                  size="sm"
                />
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="rounded-lg bg-muted/40 px-3 py-4 text-center text-xs font-normal text-muted-foreground">
          {entries.length === 0 ? "No audit entries yet." : "No entries match this filter."}
        </p>
      )}

      {hiddenCount > 0 ? (
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => setShowAll(true)}
          className="min-h-11 w-fit font-dotmatrix text-[0.7rem] transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-9"
        >
          SHOW {hiddenCount} MORE
        </Button>
      ) : null}
    </div>
  )
}

export { AuditTrail }
