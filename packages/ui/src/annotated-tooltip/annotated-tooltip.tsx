"use client"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip/tooltip"
import type { AnnotatedTooltipProps } from "./annotated-tooltip.types"
import {
  annotatedTooltipVariants,
  type AnnotatedTooltipVariantProps,
} from "./annotated-tooltip.variants"

function AnnotatedTooltip({
  title,
  description,
  annotation,
  meta,
  triggerLabel = "Show annotation",
  side = "top",
  align = "center",
  sideOffset = 8,
  delay,
  open,
  defaultOpen,
  onOpenChange,
  variant = "default",
  size = "md",
  className,
}: AnnotatedTooltipProps & AnnotatedTooltipVariantProps) {
  return (
    <TooltipProvider delay={delay}>
      <Tooltip open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <TooltipTrigger
          render={
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label={triggerLabel}
              className="size-6 shrink-0 rounded-full max-sm:size-11"
            />
          }
        >
          <span
            aria-hidden
            className={cn(
              "s02-breathe size-2 rounded-full",
              variant === "accent" ? "bg-rx-cyan" : "bg-brand"
            )}
          />
        </TooltipTrigger>
        <TooltipContent
          data-slot="annotated-tooltip"
          side={side}
          align={align}
          sideOffset={sideOffset}
          className={cn(annotatedTooltipVariants({ variant, size }), "break-words", className)}
        >
          <div className="flex flex-col gap-1">
            {annotation ? (
              <span className="mb-0.5 inline-flex w-fit items-center rounded-md border border-border/35 bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.625rem] text-brand">
                {annotation}
              </span>
            ) : null}
            {title ? (
              <p className="text-sm font-normal text-foreground">{title}</p>
            ) : null}
            {description ? (
              <p className="text-xs font-normal text-muted-foreground">
                {description}
              </p>
            ) : null}
            {meta ? (
              <p className="mt-1.5 border-t border-border/35 pt-1.5 font-dotmatrix text-[0.6875rem] text-muted-foreground">
                {meta}
              </p>
            ) : null}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export { AnnotatedTooltip }
