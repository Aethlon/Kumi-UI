import * as React from "react"
import { CalendarBlankIcon as CalendarBlank, UserIcon as User } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Checkbox } from "../checkbox/checkbox"
import {
  actionItemCardVariants,
  type ActionItemCardVariantProps,
} from "./action-item-card.variants"
import type {
  ActionItemCardProps,
  ActionItemPriority,
} from "./action-item-card.types"

const PRIORITY_BADGE: Record<
  ActionItemPriority,
  "outline" | "secondary" | "default" | "destructive"
> = {
  low: "outline",
  normal: "secondary",
  high: "default",
  urgent: "destructive",
}

const PRIORITY_LABEL: Record<ActionItemPriority, string> = {
  low: "Low",
  normal: "Normal",
  high: "High",
  urgent: "Urgent",
}

function ActionItemCard({
  title,
  description,
  owner,
  due,
  priority = "normal",
  checked,
  defaultChecked = false,
  disabled = false,
  onCheckedChange,
  variant,
  className,
  ...props
}: ActionItemCardProps & ActionItemCardVariantProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked)
  const isChecked = checked ?? internalChecked

  function handleCheckedChange(next: boolean) {
    if (checked === undefined) setInternalChecked(next)
    onCheckedChange?.(next)
  }

  const titleText = typeof title === "string" ? title : "action item"

  return (
    <div
      data-slot="action-item-card"
      data-checked={isChecked || undefined}
      data-priority={priority}
      className={cn(
        actionItemCardVariants({ variant }),
        "flex items-start gap-3 p-4 transition-[background-color,border-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
        isChecked && "opacity-70",
        className,
      )}
      {...props}
    >
      <Checkbox
        checked={isChecked}
        disabled={disabled}
        aria-label={`Mark complete: ${titleText}`}
        onCheckedChange={(next) => handleCheckedChange(next === true)}
        className="mt-0.5 shrink-0"
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p
            className={cn(
              "min-w-0 text-sm font-semibold break-words text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              isChecked && "text-muted-foreground line-through decoration-muted-foreground/60",
            )}
          >
            {title}
          </p>
          <Badge
            variant={PRIORITY_BADGE[priority]}
            className="shrink-0 font-dotmatrix text-[0.6rem] tracking-widest uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          >
            {PRIORITY_LABEL[priority]}
          </Badge>
          {isChecked ? (
            <Badge
              key="done"
              variant="outline"
              className="s02-overlay-in shrink-0 font-dotmatrix text-[0.6rem] tracking-widest uppercase"
            >
              Done
            </Badge>
          ) : null}
        </div>
        {description ? (
          <p className="mt-1 text-sm font-normal break-words text-muted-foreground">
            {description}
          </p>
        ) : null}
        {owner || due ? (
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
            {owner ? (
              <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-normal text-muted-foreground">
                <User size={14} weight="light" aria-hidden className="shrink-0" />
                <span className="truncate">{owner}</span>
              </span>
            ) : null}
            {due ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                <CalendarBlank size={14} weight="light" aria-hidden />
                {due}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
      <span className="sr-only" role="status">
        {isChecked ? "Completed" : "Not completed"}
      </span>
    </div>
  )
}

export { ActionItemCard }
