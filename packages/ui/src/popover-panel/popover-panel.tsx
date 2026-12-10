import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../popover/popover"
import { popoverPanelVariants, type PopoverPanelVariantProps } from "./popover-panel.variants"
import type { PopoverPanelProps } from "./popover-panel.types"

const CONTENT_WIDTH = { sm: "w-64", md: "w-80", lg: "w-96" } as const

function PopoverPanel({
  triggerLabel = "Open panel",
  title,
  description,
  footer,
  align = "center",
  side = "bottom",
  open,
  defaultOpen,
  onOpenChange,
  children,
  className,
  variant,
  size = "md",
  ...props
}: PopoverPanelProps & PopoverPanelVariantProps) {
  const buttonSize = size === "sm" ? "sm" : size === "lg" ? "lg" : "default"
  const width = CONTENT_WIDTH[size ?? "md"]

  return (
    <div data-slot="popover-panel" className={cn(popoverPanelVariants({ variant, size }), className)} {...props}>
      <Popover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <PopoverTrigger
          render={<Button variant="outline" size={buttonSize} className="max-sm:h-11" />}
        >
          {triggerLabel}
        </PopoverTrigger>
        <PopoverContent
          align={align}
          side={side}
          aria-label={title ? undefined : triggerLabel}
          // Non-modal: pointer opens keep focus on the trigger; keyboard opens
          // still move focus into the popup so Tab reaches its content.
          initialFocus={(openType) => openType === "keyboard"}
          className={cn(
            width,
            "max-w-[calc(100vw-1.5rem)] rounded-2xl border border-border/35 bg-popover p-3 shadow-[var(--shadow-card)]",
            "max-h-[var(--available-height)] overflow-y-auto overscroll-contain max-sm:pb-[max(1rem,env(safe-area-inset-bottom))]",
            "origin-(--transform-origin) data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none",
            "max-sm:[&_button]:min-h-11"
          )}
        >
          {title || description ? (
            <PopoverHeader>
              {title ? <PopoverTitle>{title}</PopoverTitle> : null}
              {description ? <PopoverDescription>{description}</PopoverDescription> : null}
            </PopoverHeader>
          ) : null}
          {children ? <div className="flex flex-col gap-2 text-sm font-normal text-muted-foreground">{children}</div> : null}
          {footer ? <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border/35 pt-2.5">{footer}</div> : null}
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { PopoverPanel }
