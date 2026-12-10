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
        <PopoverTrigger render={<Button variant="outline" size={buttonSize} />}>{triggerLabel}</PopoverTrigger>
        <PopoverContent
          align={align}
          side={side}
          className={cn(width, "max-w-[calc(100vw-2rem)] rounded-2xl border border-border/35 bg-popover p-3 shadow-[var(--shadow-card)] data-open:s02-pop-in data-closed:s02-pop-out")}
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
