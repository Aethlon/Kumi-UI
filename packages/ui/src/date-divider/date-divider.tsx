import { CalendarBlankIcon as CalendarBlank } from "@kumi/icons"

import { cn } from "@kumi/utils"

import {
  dateDividerPillVariants,
  dateDividerVariants,
  type DateDividerVariantProps,
} from "./date-divider.variants"
import type { DateDividerProps } from "./date-divider.types"

function DateDivider({
  date,
  label,
  variant,
  size,
  className,
  children,
  ...props
}: DateDividerProps & DateDividerVariantProps) {
  const text = children ?? label ?? date ?? ""

  return (
    <div
      role="separator"
      aria-label={typeof text === "string" && text ? text : undefined}
      data-slot="date-divider"
      className={cn(dateDividerVariants({ variant, size }), className)}
      {...props}
    >
      <span aria-hidden className="h-px min-w-0 flex-1 bg-border/35" />
      <span data-slot="date-divider-pill" className={cn(dateDividerPillVariants({ variant }))}>
        <CalendarBlank size={12} weight="light" aria-hidden className="shrink-0" />
        {text}
      </span>
      <span aria-hidden className="h-px min-w-0 flex-1 bg-border/35" />
    </div>
  )
}

export { DateDivider }
