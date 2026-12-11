import * as React from "react"
import { ArrowUpRightIcon as ArrowUpRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Kbd, KbdGroup } from "../kbd/kbd"
import { commandTriggerBarVariants, type CommandTriggerBarVariantProps } from "./command-trigger-bar.variants"
import type { CommandTriggerBarProps } from "./command-trigger-bar.types"

function CommandTriggerBar({
  placeholder = "Search or run a command",
  shortcut,
  badge,
  onOpen,
  onClick,
  className,
  variant,
  size,
  type = "button",
  ...props
}: CommandTriggerBarProps & CommandTriggerBarVariantProps) {
  return (
    <button
      type={type}
      data-slot="command-trigger-bar"
      aria-label="Open command palette"
      className={cn(commandTriggerBarVariants({ variant, size }), className)}
      onClick={(event) => {
        onClick?.(event)
        onOpen?.()
      }}
      {...props}
    >
      <span aria-hidden="true" className="font-dotmatrix text-muted-foreground">
        ⌘
      </span>
      <span className="min-w-0 flex-1 truncate text-left text-muted-foreground">{placeholder}</span>
      {badge ? <Badge variant="secondary">{badge}</Badge> : null}
      {shortcut ?? (
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      )}
      <ArrowUpRight weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
    </button>
  )
}

export { CommandTriggerBar }
