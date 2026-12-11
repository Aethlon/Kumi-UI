import * as React from "react"
import { InfoIcon as Info } from "@kumi/icons"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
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
      <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
        {React.isValidElement(children) ? (
          <PopoverPrimitive.Trigger render={children as React.ReactElement} aria-label={title} />
        ) : (
          <PopoverPrimitive.Trigger
            render={<Button variant="outline" size="sm" className="max-sm:h-11" />}
            aria-label={title}
          >
            <Info size={16} weight="light" aria-hidden />
            <span className="max-w-40 truncate">{children ?? fallbackLabel}</span>
          </PopoverPrimitive.Trigger>
        )}
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Positioner
            side={side}
            align={align}
            sideOffset={6}
            collisionPadding={8}
            className="isolate z-50"
          >
            <PopoverPrimitive.Popup
              data-slot="tooltip-card-content"
              className="z-50 flex max-h-[min(28rem,calc(100dvh-1.5rem))] w-72 max-w-[calc(100vw-1.5rem)] origin-(--transform-origin) flex-col gap-2 overflow-y-auto overscroll-contain rounded-2xl border border-border/35 bg-popover p-4 text-sm text-foreground shadow-[var(--shadow-surface)] outline-hidden data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none"
            >
              <div className="s02-list-in flex flex-col gap-2">
                <div className="flex flex-col gap-1">
                  <PopoverPrimitive.Title className="text-sm font-normal text-foreground">
                    {title}
                  </PopoverPrimitive.Title>
                  {meta ? (
                    <p className="font-dotmatrix text-xs text-muted-foreground">{meta}</p>
                  ) : null}
                  {description ? (
                    <PopoverPrimitive.Description className="text-sm font-normal text-muted-foreground">
                      {description}
                    </PopoverPrimitive.Description>
                  ) : null}
                </div>
                {actions && actions.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {actions.map((action, index) => (
                      <Button
                        key={action.id}
                        type="button"
                        size="sm"
                        variant={action.variant ?? (index === 0 ? "default" : "ghost")}
                        disabled={action.disabled}
                        className="max-sm:h-11"
                        onClick={() => handleAction(action)}
                      >
                        {action.icon}
                        {action.label}
                      </Button>
                    ))}
                  </div>
                ) : null}
              </div>
            </PopoverPrimitive.Popup>
          </PopoverPrimitive.Positioner>
        </PopoverPrimitive.Portal>
      </PopoverPrimitive.Root>
    </span>
  )
}

export { TooltipCard }
