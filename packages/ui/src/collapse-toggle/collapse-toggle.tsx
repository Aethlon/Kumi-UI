import * as React from "react"
import { ChevronDownIcon as CaretDown } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { collapseToggleVariants, type CollapseToggleVariantProps } from "./collapse-toggle.variants"
import type { CollapseToggleProps } from "./collapse-toggle.types"

/* Disclosure toggle for a section: label plus a chevron that rotates
   between pointing down (expanded) and right (collapsed). Controlled
   via `expanded`/`onExpandedChange` or uncontrolled via
   `defaultExpanded`. Always exposes `aria-expanded`. */
function CollapseToggle({
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  label = "Section",
  controlsId,
  disabled = false,
  variant,
  size,
  id,
  className,
}: CollapseToggleProps & CollapseToggleVariantProps) {
  const [internal, setInternal] = React.useState(defaultExpanded)
  const current = expanded ?? internal
  const accessibleName = `${current ? "Collapse" : "Expand"} ${label}`

  function toggle() {
    const next = !current
    if (expanded === undefined) setInternal(next)
    onExpandedChange?.(next)
  }

  return (
    <Button
      type="button"
      data-slot="collapse-toggle"
      id={id}
      variant={variant === "quiet" ? "ghost" : "outline"}
      size={size === "sm" ? "sm" : "default"}
      disabled={disabled}
      onClick={toggle}
      aria-label={accessibleName}
      aria-expanded={current}
      data-expanded={current || undefined}
      aria-controls={controlsId}
      className={cn(
        collapseToggleVariants({ variant, size }),
        "focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <span className="min-w-0 truncate">{label}</span>
      <CaretDown
        size={16}
        weight="light"
        aria-hidden
        className={cn(
          "shrink-0 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          current ? "rotate-0" : "-rotate-90",
        )}
      />
    </Button>
  )
}

export { CollapseToggle }
