import * as React from "react"
import {
  ArrowsLeftRightIcon as ArrowsLeftRight,
  EyeIcon as Eye,
  PauseIcon as Pause,
  SquareIcon as Square,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { agentActionsVariants, type AgentActionsVariantProps } from "./agent-actions.variants"
import type { AgentActionItem, AgentActionsProps } from "./agent-actions.types"

const DEFAULT_ACTIONS: AgentActionItem[] = [
  { id: "inspect", label: "Inspect", icon: <Eye weight="light" aria-hidden="true" />, variant: "primary" },
  { id: "handoff", label: "Handoff", icon: <ArrowsLeftRight weight="light" aria-hidden="true" /> },
  { id: "pause", label: "Pause", icon: <Pause weight="light" aria-hidden="true" />, variant: "secondary" },
  { id: "stop", label: "Stop", icon: <Square weight="light" aria-hidden="true" />, variant: "destructive" },
]

function toButtonVariant(action: AgentActionItem) {
  if (action.variant === "primary") return "default" as const
  if (action.variant === "destructive") return "destructive" as const
  if (action.variant === "ghost") return "ghost" as const
  return "secondary" as const
}

/* Roving arrow-key traversal for the toolbar (ARIA toolbar pattern). */
function focusableActions(root: HTMLElement): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>('button:not([disabled]), [role="button"]:not([aria-disabled="true"])'),
  ).filter((element) => element.tabIndex !== -1)
}

function AgentActions({
  actions,
  label = "Agent actions",
  onAction,
  onKeyDown,
  className,
  variant,
  size,
  align,
  orientation,
  children,
  ...props
}: AgentActionsProps & AgentActionsVariantProps) {
  const items = actions ?? DEFAULT_ACTIONS
  const buttonSize = size === "lg" ? "default" : size === "sm" ? "xs" : "sm"
  const stacked = orientation === "stacked"

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return

    const nextKey = stacked ? "ArrowDown" : "ArrowRight"
    const prevKey = stacked ? "ArrowUp" : "ArrowLeft"
    if (![nextKey, prevKey, "Home", "End"].includes(event.key)) return

    const focusable = focusableActions(event.currentTarget)
    if (focusable.length === 0) return

    event.preventDefault()
    const current = focusable.indexOf(document.activeElement as HTMLElement)
    let next = current
    if (event.key === nextKey) next = current < 0 ? 0 : (current + 1) % focusable.length
    if (event.key === prevKey) next = current <= 0 ? focusable.length - 1 : current - 1
    if (event.key === "Home") next = 0
    if (event.key === "End") next = focusable.length - 1
    focusable[next]?.focus()
  }

  return (
    <div
      data-slot="agent-actions"
      data-orientation={stacked ? "vertical" : "horizontal"}
      role="toolbar"
      aria-label={label}
      aria-orientation={stacked ? "vertical" : "horizontal"}
      onKeyDown={handleKeyDown}
      className={cn(
        agentActionsVariants({ variant, size, align, orientation }),
        /* Staggered entrance, 44px touch targets on phones, eased press. */
        "s02-list-in [&_[data-slot=button]]:min-h-11 sm:[&_[data-slot=button]]:min-h-0 [&_[data-slot=button]]:active:scale-[0.98]",
        className,
      )}
      {...props}
    >
      {children ??
        items.map((action) => (
          <Button
            key={action.id}
            type="button"
            variant={toButtonVariant(action)}
            size={buttonSize}
            disabled={action.disabled}
            aria-label={action.ariaLabel}
            onClick={() => onAction?.(action.id, action)}
          >
            {action.icon ? <span data-icon="inline-start" className="inline-flex shrink-0">{action.icon}</span> : null}
            <span className="truncate">{action.label}</span>
            {action.shortcut ? (
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">{action.shortcut}</span>
            ) : null}
          </Button>
        ))}
    </div>
  )
}

export { AgentActions }
