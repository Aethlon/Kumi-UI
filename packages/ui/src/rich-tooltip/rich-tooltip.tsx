"use client"

import { InfoIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip/tooltip"
import type { RichTooltipProps } from "./rich-tooltip.types"
import {
  richTooltipVariants,
  type RichTooltipVariantProps,
} from "./rich-tooltip.variants"

function RichTooltip({
  title,
  description,
  meta,
  shortcut,
  children,
  triggerLabel,
  side = "top",
  align = "center",
  sideOffset = 6,
  delay,
  open,
  defaultOpen,
  onOpenChange,
  variant = "default",
  size = "md",
  className,
}: RichTooltipProps & RichTooltipVariantProps) {
  return (
    <TooltipProvider delay={delay}>
      <Tooltip open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <TooltipTrigger
          render={
            <Button
              variant="ghost"
              size="sm"
              aria-label={triggerLabel ?? (children ? undefined : "More information")}
              className="max-sm:h-11"
            />
          }
        >
          {children ?? <InfoIcon aria-hidden />}
        </TooltipTrigger>
        <TooltipContent
          data-slot="rich-tooltip"
          side={side}
          align={align}
          sideOffset={sideOffset}
          className={cn(richTooltipVariants({ variant, size }), "break-words", className)}
        >
          <div className="flex flex-col gap-1">
            {title ? (
              <p
                className={cn(
                  "text-sm font-normal text-foreground",
                  variant === "accent" && "text-brand"
                )}
              >
                {title}
              </p>
            ) : null}
            {description ? (
              <p className="text-xs font-normal text-muted-foreground">{description}</p>
            ) : null}
            {meta || shortcut ? (
              <div className="mt-1.5 flex items-center justify-between gap-3 border-t border-border/35 pt-1.5">
                {meta ? (
                  <span className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
                    {meta}
                  </span>
                ) : (
                  <span />
                )}
                {shortcut}
              </div>
            ) : null}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export { RichTooltip }
