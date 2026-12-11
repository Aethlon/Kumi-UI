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
      data-closed={!isOpen || undefined}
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
        className="flex min-h-11 w-full touch-manipulation items-center gap-2 rounded-lg py-1.5 text-left outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/60 active:bg-accent active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:active:scale-100"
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
      <div
        id={contentId}
        data-slot="nav-group-content"
        data-open={isOpen || undefined}
        data-closed={!isOpen || undefined}
        role="region"
        aria-labelledby={triggerId}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden" inert={!isOpen} aria-hidden={!isOpen || undefined}>
          {children}
        </div>
      </div>
    </div>
  )
}

export { NavGroup }
