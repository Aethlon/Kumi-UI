import { ArrowsOutIcon as ArrowsOut } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { expandAllVariants, type ExpandAllVariantProps } from "./expand-all.variants"
import type { ExpandAllProps } from "./expand-all.types"

/* "Expand all" action button for trees and grouped lists. Fires
   `onExpand` on activation; optional counts render as a dotmatrix
   telemetry readout beside the label. */
function ExpandAll({
  onExpand,
  label = "Expand all",
  expandedCount,
  totalCount,
  disabled = false,
  variant,
  size,
  id,
  className,
}: ExpandAllProps & ExpandAllVariantProps) {
  const showCount = expandedCount !== undefined
  const countText = showCount
    ? totalCount !== undefined
      ? `${expandedCount}/${totalCount}`
      : `${expandedCount}`
    : null

  return (
    <Button
      type="button"
      data-slot="expand-all"
      id={id}
      variant={variant === "quiet" ? "ghost" : "outline"}
      size={size === "sm" ? "sm" : "default"}
      disabled={disabled}
      onClick={() => onExpand?.()}
      aria-label={countText ? `${label} (${countText} expanded)` : label}
      className={cn(
        expandAllVariants({ variant, size }),
        "focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <ArrowsOut size={16} weight="light" aria-hidden />
      <span>{label}</span>
      {countText ? (
        <span
          key={countText}
          aria-hidden
          className="s02-pop-in font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
        >
          {countText}
        </span>
      ) : null}
    </Button>
  )
}

export { ExpandAll }
