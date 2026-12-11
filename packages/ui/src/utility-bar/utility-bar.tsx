import { cn } from "@kumi/utils"

import type { UtilityBarItemProps, UtilityBarProps } from "./utility-bar.types"
import {
  utilityBarInnerVariants,
  utilityBarItemVariants,
  utilityBarVariants,
} from "./utility-bar.variants"

/* Utility bar — a thin meta strip that sits above the primary header:
   environment, region, uptime and quick utility links in dotmatrix type.
   The leading slot scrolls inside the bar so it never overflows at 390px. */

function UtilityBar({
  start,
  end,
  children,
  className,
  variant = "default",
  size = "md",
  "aria-label": ariaLabel,
  ...props
}: UtilityBarProps) {
  return (
    <div
      data-slot="utility-bar"
      role="region"
      aria-label={ariaLabel ?? "Utility"}
      className={cn(utilityBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className={cn(utilityBarInnerVariants({ size }))}>
        <div className="flex min-w-0 flex-1 items-center gap-4 overflow-x-auto overscroll-contain">
          {start ?? children}
        </div>
        {end ? (
          <div className="flex shrink-0 items-center gap-3">{end}</div>
        ) : null}
      </div>
    </div>
  )
}

function UtilityBarItem({
  className,
  tone,
  ...props
}: UtilityBarItemProps) {
  return (
    <span
      data-slot="utility-bar-item"
      className={cn(utilityBarItemVariants({ tone }), className)}
      {...props}
    />
  )
}

export { UtilityBar, UtilityBarItem }
