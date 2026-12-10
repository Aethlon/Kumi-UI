"use client"

import * as React from "react"
import { ArrowRight, Question } from "@phosphor-icons/react"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover"
import type { HelpPopoverProps } from "./help-popover.types"
import {
  helpPopoverVariants,
  type HelpPopoverVariantProps,
} from "./help-popover.variants"

function HelpPopover({
  title,
  description,
  links,
  actionLabel,
  onAction,
  triggerLabel = "Get help",
  dismissLabel = "Dismiss help",
  children,
  side = "bottom",
  align = "end",
  sideOffset = 8,
  open,
  defaultOpen = false,
  onOpenChange,
  variant = "default",
  size = "md",
  className,
}: HelpPopoverProps & HelpPopoverVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen

  const handleOpenChange = (next: boolean) => {
    if (open === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const handleAction = () => {
    onAction?.()
    handleOpenChange(false)
  }

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={triggerLabel}
            className="text-muted-foreground hover:text-foreground"
          />
        }
      >
        <Question size={16} weight="light" aria-hidden />
      </PopoverTrigger>
      <PopoverContent
        data-slot="help-popover"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={cn(helpPopoverVariants({ variant, size }), className)}
      >
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden
            className={cn(
              "inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted",
              variant === "tinted" ? "text-rx-sky" : "text-foreground"
            )}
          >
            <Question size={16} weight="light" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-sm font-normal text-foreground">{title}</p>
            {description ? (
              <p className="text-sm font-normal text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={dismissLabel}
            className="shrink-0 text-muted-foreground hover:text-foreground"
            onClick={() => handleOpenChange(false)}
          >
            <XIcon aria-hidden />
          </Button>
        </div>
        {links?.length ? (
          <div className="flex flex-col">
            {links.map((link) => (
              <button
                key={link.label}
                type="button"
                className="group flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                onClick={() => {
                  link.onSelect?.()
                  handleOpenChange(false)
                }}
              >
                <span>{link.label}</span>
                <ArrowRight
                  size={14}
                  weight="light"
                  aria-hidden
                  className="shrink-0 text-muted-foreground transition-transform duration-150 ease-[var(--ease-snappy)] group-hover:translate-x-0.5"
                />
              </button>
            ))}
          </div>
        ) : null}
        {children ? <div className="flex flex-col gap-2">{children}</div> : null}
        {actionLabel ? (
          <div className="flex justify-end border-t border-border/35 pt-2.5">
            <Button size="sm" onClick={handleAction}>
              {actionLabel}
            </Button>
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}

export { HelpPopover }
