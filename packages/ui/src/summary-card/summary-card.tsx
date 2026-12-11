import * as React from "react"
import {
  ChevronDownIcon as CaretDown,
  ChevronUpIcon as CaretUp,
  FileTextIcon as FileText,
} from "@kumi/icons"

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
  const leadBullets = isCollapsible ? bullets.slice(0, limit) : bullets
  const extraBullets = isCollapsible ? bullets.slice(limit) : []
  const hiddenCount = extraBullets.length

  function toggle() {
    const next = !expanded
    setExpanded(next)
    onExpandedChange?.(next)
  }

  return (
    <div
      data-slot="summary-card"
      data-expanded={expanded}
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

      {leadBullets.length > 0 ? (
        <ul className="grid gap-1.5">
          {leadBullets.map((bullet, index) => (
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
        <div
          data-slot="summary-card-extra"
          data-expanded={expanded}
          aria-hidden={!expanded || undefined}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <ul
            key={expanded ? "open" : "closed"}
            className={cn("grid min-h-0 gap-1.5 overflow-hidden", expanded && "s02-list-in")}
          >
            {extraBullets.map((bullet, index) => (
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
        </div>
      ) : null}

      {isCollapsible ? (
        <div>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            aria-expanded={expanded}
            onClick={toggle}
            className="min-h-11 gap-1.5"
          >
            {expanded ? (
              <>
                {collapseLabel}
                <CaretUp size={12} weight="light" aria-hidden data-icon="inline-end" />
              </>
            ) : (
              <>
                {expandLabel}
                <span className="font-dotmatrix text-[0.65rem]">+{hiddenCount}</span>
                <span
                  aria-hidden
                  className="inline-flex transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                >
                  <CaretDown size={12} weight="light" data-icon="inline-end" />
                </span>
              </>
            )}
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export { SummaryCard }
