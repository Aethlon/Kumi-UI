import * as React from "react"
import { Info } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "../popover/popover"
import { tooltipCardVariants, type TooltipCardVariantProps } from "./tooltip-card.variants"
import type { TooltipCardAction, TooltipCardProps } from "./tooltip-card.types"

/* Rich tooltip card backed by Popover (not hover Tooltip) so its actions stay
   reachable by keyboard and touch at 390px. `children` may be the trigger
   element itself; otherwise a fallback button shows `children`/fallbackLabel. */
function TooltipCard({
  title,
  description,
  meta,
  actions,
  onAction,
  children,
  fallbackLabel = "Details",
  side = "top",
  align = "center",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  variant,
  size,
}: TooltipCardProps & TooltipCardVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const open = openProp ?? internalOpen

  function setOpen(next: boolean) {
    if (openProp === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  function handleAction(action: TooltipCardAction) {
    onAction?.(action.id, action)
    if (action.closeOnSelect !== false) setOpen(false)
  }

  return (
    <span data-slot="tooltip-card" className={cn(tooltipCardVariants({ variant, size }), className)}>
      <Popover open={open} onOpenChange={setOpen}>
        {React.isValidElement(children) ? (
          <PopoverTrigger render={children as React.ReactElement} aria-label={title} />
        ) : (
          <PopoverTrigger render={<Button variant="outline" size="sm" />} aria-label={title}>
            <Info size={16} weight="light" aria-hidden />
            <span className="max-w-40 truncate">{children ?? fallbackLabel}</span>
          </PopoverTrigger>
        )}
        <PopoverContent side={side} align={align} className="w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-border/35 bg-popover p-4 shadow-[var(--shadow-surface)]">
          <PopoverHeader>
            <PopoverTitle className="text-sm text-foreground">{title}</PopoverTitle>
            {meta ? <p className="font-dotmatrix text-xs text-muted-foreground">{meta}</p> : null}
            {description ? <PopoverDescription className="text-sm font-normal text-muted-foreground">{description}</PopoverDescription> : null}
          </PopoverHeader>
          {actions && actions.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {actions.map((action, index) => (
                <Button
                  key={action.id}
                  type="button"
                  size="sm"
                  variant={action.variant ?? (index === 0 ? "default" : "ghost")}
                  disabled={action.disabled}
                  onClick={() => handleAction(action)}
                >
                  {action.icon}
                  {action.label}
                </Button>
              ))}
            </div>
          ) : null}
        </PopoverContent>
      </Popover>
    </span>
  )
}

export { TooltipCard }
