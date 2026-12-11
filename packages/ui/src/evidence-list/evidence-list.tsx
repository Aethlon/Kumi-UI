import * as React from "react"
import { ListChecksIcon as ListChecks } from "@kumi/icons"

import { EvidenceCard } from "../evidence-card/evidence-card"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { evidenceListVariants, type EvidenceListVariantProps } from "./evidence-list.variants"
import type { EvidenceListItem, EvidenceListProps } from "./evidence-list.types"
import type { EvidenceKind } from "../evidence-card/evidence-card.types"

type EvidenceFilter = "all" | EvidenceKind

const FILTERS: { value: EvidenceFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "document", label: "Documents" },
  { value: "web", label: "Web" },
  { value: "dataset", label: "Datasets" },
  { value: "observation", label: "Observations" },
  { value: "quote", label: "Quotes" },
]

function EvidenceList({
  title = "Evidence",
  description,
  items,
  onVerifiedChange,
  className,
  variant,
  size,
  ...props
}: EvidenceListProps & EvidenceListVariantProps) {
  const [filter, setFilter] = React.useState<EvidenceFilter>("all")
  const [verifiedOnly, setVerifiedOnly] = React.useState(false)
  const [verifiedIds, setVerifiedIds] = React.useState<Set<string>>(
    () => new Set(items.filter((item) => item.defaultVerified).map((item) => item.id)),
  )

  const visible = items.filter((item) => {
    const kind = item.kind ?? "document"
    if (filter !== "all" && kind !== filter) return false
    if (verifiedOnly && !verifiedIds.has(item.id)) return false
    return true
  })
  const average =
    items.length > 0
      ? Math.round(items.reduce((sum, item) => sum + Math.max(0, Math.min(100, item.confidence)), 0) / items.length)
      : 0

  function handleVerified(item: EvidenceListItem, verified: boolean) {
    setVerifiedIds((prev) => {
      const next = new Set(prev)
      if (verified) next.add(item.id)
      else next.delete(item.id)
      return next
    })
    onVerifiedChange?.(item, verified)
  }

  return (
    <div
      data-slot="evidence-list"
      className={cn(evidenceListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
          <ListChecks size={18} weight="light" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-foreground">{title}</h3>
          {description ? (
            <p className="mt-0.5 text-xs font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {verifiedIds.size}/{items.length} VERIFIED
        </span>
      </div>

      <p className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {items.length} ITEMS · AVG CONFIDENCE {average}%
      </p>

      <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Filter evidence by kind">
        {FILTERS.map((item) => (
          <Button
            key={item.value}
            type="button"
            size="xs"
            variant={filter === item.value ? "secondary" : "ghost"}
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
            className="min-h-11 font-dotmatrix text-[0.7rem]"
          >
            {item.label.toUpperCase()}
          </Button>
        ))}
        <Button
          type="button"
          size="xs"
          variant={verifiedOnly ? "secondary" : "ghost"}
          aria-pressed={verifiedOnly}
          onClick={() => setVerifiedOnly((prev) => !prev)}
          className="ml-auto min-h-11 font-dotmatrix text-[0.7rem]"
        >
          VERIFIED ONLY
        </Button>
      </div>

      {visible.length > 0 ? (
        <div key={`${filter}-${verifiedOnly}`} className="s02-list-in flex flex-col gap-2.5">
          {visible.map((item) => (
            <EvidenceCard
              key={item.id}
              title={item.title}
              source={item.source}
              excerpt={item.excerpt}
              confidence={item.confidence}
              kind={item.kind ?? "document"}
              defaultVerified={item.defaultVerified ?? false}
              onVerifiedChange={(verified) => handleVerified(item, verified)}
              variant="muted"
              size="sm"
            />
          ))}
        </div>
      ) : (
        <p className="rounded-lg bg-muted/40 px-3 py-4 text-center text-xs font-normal text-muted-foreground">
          {items.length === 0 ? "No evidence collected yet." : "No evidence matches these filters."}
        </p>
      )}
    </div>
  )
}

export { EvidenceList }
