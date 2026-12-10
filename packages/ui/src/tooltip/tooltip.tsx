"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn } from "@kumi/utils"

/* Trigger/content association: Base UI positions and dismisses the tooltip,
   but it does not wire `aria-describedby`. The root owns one content id and
   the current open state, so the trigger describes itself with the popup only
   while that popup is actually mounted (never a dangling reference). */
type TooltipMeta = { contentId: string; open: boolean }

const TooltipMetaContext = React.createContext<TooltipMeta | null>(null)

function TooltipProvider({
  delay = 300,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  )
}

function Tooltip({
  open,
  defaultOpen,
  onOpenChange,
  children,
  ...props
}: TooltipPrimitive.Root.Props) {
  const contentId = React.useId()
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(
    defaultOpen ?? false
  )
  const resolvedOpen = open ?? uncontrolledOpen
  const meta = React.useMemo(
    () => ({ contentId, open: resolvedOpen }),
    [contentId, resolvedOpen]
  )

  return (
    <TooltipMetaContext.Provider value={meta}>
      <TooltipPrimitive.Root
        data-slot="tooltip"
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={(next, details) => {
          if (open === undefined) setUncontrolledOpen(next)
          onOpenChange?.(next, details)
        }}
        {...props}
      >
        {children}
      </TooltipPrimitive.Root>
    </TooltipMetaContext.Provider>
  )
}

function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  const meta = React.useContext(TooltipMetaContext)
  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      aria-describedby={meta?.open ? meta.contentId : undefined}
      {...props}
    />
  )
}

function TooltipContent({
  className,
  side = "top",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  const meta = React.useContext(TooltipMetaContext)

  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionPadding={8}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          role="tooltip"
          className={cn(
            "z-50 inline-flex w-fit max-w-[calc(100vw-1.5rem)] origin-(--transform-origin) items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1.5 text-xs font-normal text-balance break-words text-secondary-foreground shadow-[var(--shadow-surface)] has-data-[slot=kbd]:pr-1.5 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-open:s02-tooltip-in data-closed:s02-tooltip-out motion-reduce:animate-none sm:max-w-xs",
            className
          )}
          {...props}
          id={meta?.contentId}
        >
          {children}
          <TooltipPrimitive.Arrow className="z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-secondary fill-secondary data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5" />
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
