import * as React from "react"

import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import type { NavGroupProps } from "./nav-group.types"
import { navGroupVariants, type NavGroupVariantProps } from "./nav-group.variants"

function NavGroup({
  label,
  icon,
  badge,
  open,
  defaultOpen = false,
  onOpenChange,
  variant,
  size,
  className,
  children,
  ...props
}: NavGroupProps & NavGroupVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen
  const triggerId = React.useId()
  const contentId = React.useId()

  function toggle() {
    const next = !isOpen
    if (open === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  return (
    <div
      data-slot="nav-group"
      data-open={isOpen || undefined}
      className={cn(navGroupVariants({ variant, size }), className)}
      {...props}
    >
      <button
        type="button"
        id={triggerId}
        data-slot="nav-group-trigger"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={toggle}
        className="flex w-full items-center gap-2 rounded-lg py-1.5 text-left outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
      >
        {icon ? (
          <span aria-hidden="true" className="inline-flex shrink-0 items-center text-muted-foreground">
            {icon}
          </span>
        ) : null}
        <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-muted-foreground uppercase">
          {label}
        </span>
        {badge !== undefined && badge !== null ? (
          <Badge variant="secondary" className="shrink-0">
            {badge}
          </Badge>
        ) : null}
        <ChevronDownIcon
          aria-hidden="true"
          className={cn(
            "shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            isOpen && "rotate-180",
          )}
        />
      </button>
      {isOpen ? (
        <div
          id={contentId}
          data-slot="nav-group-content"
          role="region"
          aria-labelledby={triggerId}
        >
          {children}
        </div>
      ) : null}
    </div>
  )
}

export { NavGroup }
