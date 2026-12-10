import * as React from "react"
import { Sidebar, SidebarSimple } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { sidebarToggleVariants, type SidebarToggleVariantProps } from "./sidebar-toggle.variants"
import type { SidebarToggleProps } from "./sidebar-toggle.types"

/* Icon button that expands/collapses the app sidebar. Controlled via
   `expanded`/`onExpandedChange` or uncontrolled via `defaultExpanded`.
   Always exposes `aria-expanded` (and `aria-controls` when given). */
function SidebarToggle({
  expanded,
  defaultExpanded = true,
  onExpandedChange,
  label = "Toggle sidebar",
  controlsId,
  showLabel = false,
  disabled = false,
  variant,
  size,
  id,
  className,
}: SidebarToggleProps & SidebarToggleVariantProps) {
  const [internal, setInternal] = React.useState(defaultExpanded)
  const current = expanded ?? internal
  const Icon = current ? SidebarSimple : Sidebar

  function toggle() {
    const next = !current
    if (expanded === undefined) setInternal(next)
    onExpandedChange?.(next)
  }

  return (
    <Button
      type="button"
      data-slot="sidebar-toggle"
      id={id}
      variant={variant === "quiet" ? "ghost" : "outline"}
      size={size === "sm" ? "sm" : showLabel ? "default" : "icon"}
      disabled={disabled}
      onClick={toggle}
      aria-label={label}
      aria-expanded={current}
      aria-controls={controlsId}
      title={label}
      className={cn(
        sidebarToggleVariants({ variant, size }),
        "focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <Icon size={16} weight="light" aria-hidden />
      {showLabel ? <span>{current ? "Hide sidebar" : "Show sidebar"}</span> : null}
    </Button>
  )
}

export { SidebarToggle }
