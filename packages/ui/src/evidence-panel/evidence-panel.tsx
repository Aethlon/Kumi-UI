import * as React from "react"
import { Scales } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { ConfidenceIndicator } from "../confidence-indicator/confidence-indicator"
import {
  evidencePanelVariants,
  type EvidencePanelVariantProps,
} from "./evidence-panel.variants"
import type {
  EvidencePanelItem,
  EvidencePanelProps,
  EvidencePanelStance,
  EvidencePanelStanceFilter,
} from "./evidence-panel.types"

const STANCES: EvidencePanelStance[] = ["supports", "contradicts", "context"]

const STANCE_TONE: Record<EvidencePanelStance, string> = {
  supports: "bg-rx-emerald/15 text-rx-emerald",
  contradicts: "bg-rx-rose/15 text-rx-rose",
  context: "bg-rx-sky/15 text-rx-sky",
}

const STANCE_DOT: Record<EvidencePanelStance, string> = {
  supports: "bg-rx-emerald",
  contradicts: "bg-rx-rose",
  context: "bg-rx-sky",
}

/*
 * EvidencePanel — weighed evidence cards. Stance chips filter supports /
 * contradicts / context; each card reuses ConfidenceIndicator so the
 * confidence value is always a meter plus printed percent, and selecting a
 * card expands its detail and source.
 */
function EvidencePanel({
  items,
  title = "Evidence",
  defaultStanceFilter = "all",
  defaultSelectedId,
  selectedId,
  onSelect,
  className,
  variant,
  size = "md",
  ...props
}: EvidencePanelProps & EvidencePanelVariantProps) {
  const [filter, setFilter] = React.useState<EvidencePanelStanceFilter>(
    defaultStanceFilter,
  )
  const [internalId, setInternalId] = React.useState<string | null>(
    defaultSelectedId ?? null,
  )
  const activeId = selectedId ?? internalId

  const visible = items.filter(
    (item) => filter === "all" || (item.stance ?? "context") === filter,
  )

  function toggle(item: EvidencePanelItem) {
    const next = activeId === item.id ? null : item.id
    if (selectedId === undefined) setInternalId(next)
    onSelect?.(item)
  }

  return (
    <div
      data-slot="evidence-panel"
      className={cn(evidencePanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Scales size={16} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </p>
        <p className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          {visible.length} / {items.length} ITEMS
        </p>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Evidence stance filter">
        {([
          { id: "all" as EvidencePanelStanceFilter, label: "All", count: items.length },
          ...STANCES.map((stance) => ({
            id: stance as EvidencePanelStanceFilter,
            label: stance as string,
            count: items.filter((item) => (item.stance ?? "context") === stance)
              .length,
          })),
        ] as { id: EvidencePanelStanceFilter; label: string; count: number }[]).map((entry) => {
          const active = filter === entry.id
          return (
            <button
              key={entry.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(entry.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-normal capitalize outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                active
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              {entry.label === "All" ? null : (
                <span
                  aria-hidden
                  className={cn(
                    "size-2 shrink-0 rounded-lg",
                    STANCE_DOT[entry.id as EvidencePanelStance],
                  )}
                />
              )}
              {entry.label}
              <span className="font-dotmatrix text-[0.65rem] tabular-nums">
                {entry.count}
              </span>
            </button>
          )
        })}
      </div>

      {visible.length === 0 ? (
        <p className="pt-3 text-sm font-normal text-muted-foreground">
          No evidence with this stance.
        </p>
      ) : (
        <ul className="mt-3 grid gap-2 sm:grid-cols-2" aria-label="Evidence items">
          {visible.map((item) => {
            const stance = item.stance ?? "context"
            const confidence = Math.min(
              100,
              Math.max(0, Math.round(item.confidence)),
            )
            const expanded = activeId === item.id
            return (
              <li key={item.id} className="min-w-0">
                <div
                  className={cn(
                    "grid w-full min-w-0 gap-2 rounded-lg border border-border/35 bg-muted/40 p-3 transition-colors duration-150 ease-[var(--ease-snappy)]",
                    expanded && "bg-muted/70 ring-2 ring-brand/50",
                  )}
                >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-label={`Evidence: ${item.title}`}
                  onClick={() => toggle(item)}
                  className="grid w-full min-w-0 gap-2 rounded-lg text-left outline-none transition-transform duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex min-w-0 flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "rounded-lg px-1.5 py-0.5 font-dotmatrix text-[0.6rem] tracking-widest",
                        STANCE_TONE[stance],
                      )}
                    >
                      {stance.toUpperCase()}
                    </span>
                    {item.source ? (
                      <span className="min-w-0 flex-1 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                        {item.source}
                      </span>
                    ) : null}
                  </span>
                  <span className="text-sm font-normal wrap-break-word text-foreground">
                    {item.title}
                  </span>
                </button>
                  <ConfidenceIndicator
                    value={confidence}
                    label="Confidence"
                    className="max-w-none"
                  />
                  {expanded && item.detail ? (
                    <span className="s02-reveal block text-xs font-normal wrap-break-word text-muted-foreground">
                      {item.detail}
                    </span>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { EvidencePanel }
