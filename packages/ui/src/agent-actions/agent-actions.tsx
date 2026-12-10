import { ArrowsLeftRight, Eye, Pause, Square } from "@phosphor-icons/react"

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

function AgentActions({
  actions,
  label = "Agent actions",
  onAction,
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

  return (
    <div
      data-slot="agent-actions"
      role="toolbar"
      aria-label={label}
      aria-orientation={orientation === "stacked" ? "vertical" : "horizontal"}
      className={cn(agentActionsVariants({ variant, size, align, orientation }), className)}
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
