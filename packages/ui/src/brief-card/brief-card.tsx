import * as React from "react"
import { ArrowUpRightIcon as ArrowUpRight, FileTextIcon as FileText } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { briefCardVariants, type BriefCardVariantProps } from "./brief-card.variants"
import type { BriefCardProps, BriefStatus } from "./brief-card.types"

const STATUS_BADGE: Record<BriefStatus, "outline" | "secondary" | "default"> = {
  draft: "outline",
  ready: "secondary",
  shared: "default",
}

const STATUS_LABEL: Record<BriefStatus, string> = {
  draft: "Draft",
  ready: "Ready",
  shared: "Shared",
}

function BriefCard({
  title,
  context,
  headline,
  points = [],
  status = "ready",
  meta,
  actionLabel = "Open brief",
  onOpen,
  variant,
  className,
  ...props
}: BriefCardProps & BriefCardVariantProps) {
  const [openedCount, setOpenedCount] = React.useState(0)

  function handleOpen() {
    setOpenedCount((value) => value + 1)
    onOpen?.()
  }

  return (
    <div
      data-slot="brief-card"
      data-status={status}
      className={cn(briefCardVariants({ variant }), "flex flex-col gap-3 p-4", className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground"
        >
          <FileText size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="min-w-0 text-sm font-semibold break-words text-foreground">
              {title}
            </p>
            <Badge
              variant={STATUS_BADGE[status]}
              className="shrink-0 font-dotmatrix text-[0.6rem] tracking-widest uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
              {STATUS_LABEL[status]}
            </Badge>
          </div>
          {context ? (
            <p className="mt-0.5 text-sm font-normal break-words text-muted-foreground">
              {context}
            </p>
          ) : null}
        </div>
      </div>

      <p className="text-base font-semibold break-words text-foreground">{headline}</p>

      {points.length > 0 ? (
        <ul className="s02-list-in grid gap-1.5">
          {points.map((point, index) => (
            <li
              key={index}
              data-slot="brief-card-point"
              className="flex min-w-0 items-start gap-2 text-sm font-normal break-words text-muted-foreground"
            >
              <span
                aria-hidden
                className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-muted-foreground/60"
              />
              <span className="min-w-0">{point}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          {meta ? (
            <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
              {meta}
            </span>
          ) : null}
          {openedCount > 0 ? (
            <span
              key={openedCount}
              role="status"
              className="s02-overlay-in font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
            >
              Opened ×{openedCount}
            </span>
          ) : null}
        </div>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={handleOpen}
          className="min-h-11 gap-1.5 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-7"
        >
          {actionLabel}
          <ArrowUpRight size={12} weight="light" aria-hidden data-icon="inline-end" />
        </Button>
      </div>
    </div>
  )
}

export { BriefCard }
