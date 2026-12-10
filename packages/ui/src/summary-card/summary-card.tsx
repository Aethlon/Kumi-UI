import * as React from "react"
import { CaretDown, CaretUp, FileText } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { summaryCardVariants, type SummaryCardVariantProps } from "./summary-card.variants"
import type { SummaryCardProps } from "./summary-card.types"

function SummaryCard({
  title = "Summary",
  summary,
  bullets = [],
  collapsedCount = 2,
  defaultExpanded = false,
  meta,
  expandLabel = "Show all points",
  collapseLabel = "Show fewer",
  onExpandedChange,
  variant,
  className,
  ...props
}: SummaryCardProps & SummaryCardVariantProps) {
  const [expanded, setExpanded] = React.useState(defaultExpanded)

  const limit = Math.max(0, Math.floor(collapsedCount))
  const isCollapsible = bullets.length > limit
  const visibleBullets = expanded || !isCollapsible ? bullets : bullets.slice(0, limit)
  const hiddenCount = bullets.length - visibleBullets.length

  function toggle() {
    const next = !expanded
    setExpanded(next)
    onExpandedChange?.(next)
  }

  return (
    <div
      data-slot="summary-card"
      data-expanded={expanded || undefined}
      className={cn(
        summaryCardVariants({ variant }),
        "flex flex-col gap-3 p-4",
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <FileText
          size={16}
          weight="light"
          aria-hidden
          className="shrink-0 text-muted-foreground"
        />
        <p className="text-base font-semibold text-foreground">{title}</p>
        <Badge
          variant="secondary"
          className="shrink-0 font-dotmatrix text-[0.6rem] tracking-widest uppercase"
        >
          TL;DR
        </Badge>
        {meta ? (
          <span className="ml-auto font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            {meta}
          </span>
        ) : null}
      </div>

      <p className="text-sm font-normal break-words text-foreground">{summary}</p>

      {bullets.length > 0 ? (
        <ul className="grid gap-1.5">
          {visibleBullets.map((bullet, index) => (
            <li
              key={index}
              data-slot="summary-card-bullet"
              className="flex min-w-0 items-start gap-2 text-sm font-normal break-words text-muted-foreground"
            >
              <span
                aria-hidden
                className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-brand"
              />
              <span className="min-w-0">{bullet}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {isCollapsible ? (
        <div>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            aria-expanded={expanded}
            onClick={toggle}
            className="min-h-10 gap-1.5 sm:min-h-7"
          >
            {expanded ? (
              <>
                {collapseLabel}
                <CaretUp size={12} weight="light" aria-hidden data-icon="inline-end" />
              </>
            ) : (
              <>
                {expandLabel}
                <span className="font-dotmatrix text-[0.65rem]">
                  +{hiddenCount}
                </span>
                <CaretDown size={12} weight="light" aria-hidden data-icon="inline-end" />
              </>
            )}
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export { SummaryCard }
