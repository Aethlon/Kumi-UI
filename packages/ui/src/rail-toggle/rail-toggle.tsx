import * as React from "react"
import { PushPinIcon as PushPin } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { railToggleVariants, type RailToggleVariantProps } from "./rail-toggle.variants"
import type { RailToggleProps } from "./rail-toggle.types"

/* Icon button that expands/collapses the slim navigation rail between
   icon-only and labelled modes. Controlled via `expanded`/
   `onExpandedChange` or uncontrolled via `defaultExpanded`.
   Always exposes `aria-expanded` (and `aria-controls` when given). */
function RailToggle({
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  label = "Toggle rail",
  controlsId,
  showLabel = false,
  disabled = false,
  variant,
  size,
  id,
  className,
}: RailToggleProps & RailToggleVariantProps) {
  const [internal, setInternal] = React.useState(defaultExpanded)
  const current = expanded ?? internal

  function toggle() {
    const next = !current
    if (expanded === undefined) setInternal(next)
    onExpandedChange?.(next)
  }

  return (
    <Button
      type="button"
      data-slot="rail-toggle"
      data-state={current ? "expanded" : "collapsed"}
      id={id}
      variant={variant === "quiet" ? "ghost" : "outline"}
      size={size === "sm" ? "sm" : showLabel ? "default" : "icon"}
      disabled={disabled}
      onClick={toggle}
      aria-label={label}
      aria-expanded={current}
      aria-controls={controlsId}
      aria-pressed={current}
      title={label}
      className={cn(
        railToggleVariants({ variant, size }),
        "focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <PushPin
        size={16}
        weight={current ? "fill" : "light"}
        aria-hidden
        className="transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        style={{ transform: current ? "rotate(0deg)" : "rotate(-45deg)" }}
      />
      {showLabel ? <span>{current ? "Collapse rail" : "Expand rail"}</span> : null}
    </Button>
  )
}

export { RailToggle }
