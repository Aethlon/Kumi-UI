import { ArrowRight, CheckCircle, Warning } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { handoffPanelVariants, type HandoffPanelVariantProps } from "./handoff-panel.variants"
import type { HandoffPanelProps } from "./handoff-panel.types"

function AgentChip({ name, role }: { name: string; role?: string }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")

  return (
    <div className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden
        className="grid size-8 shrink-0 place-items-center rounded-full border border-border/35 bg-muted/60 font-dotmatrix text-xs text-foreground"
      >
        {initials}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-normal text-foreground">{name}</span>
        {role ? (
          <span className="block truncate font-dotmatrix text-xs text-muted-foreground">
            {role}
          </span>
        ) : null}
      </span>
    </div>
  )
}

/**
 * Work handoff card: sender → receiver, a summary of what is being handed
 * over, and Accept/Decline actions while pending. Accepting swaps the
 * actions for a written confirmation — the caller owns the state.
 */
function HandoffPanel({
  fromName,
  fromRole,
  toName,
  toRole,
  summary,
  meta,
  state = "pending",
  onAccept,
  onDecline,
  variant,
  className,
}: HandoffPanelProps & HandoffPanelVariantProps) {
  const showActions = state === "pending" && Boolean(onAccept || onDecline)

  return (
    <section
      data-slot="handoff-panel"
      aria-label={`Handoff from ${fromName} to ${toName}`}
      className={cn(handoffPanelVariants({ variant }), className)}
    >
      <div className="flex items-center gap-2.5">
        <div className="min-w-0 flex-1">
          <AgentChip name={fromName} role={fromRole} />
        </div>
        <ArrowRight size={16} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
        <div className="min-w-0 flex-1">
          <AgentChip name={toName} role={toRole} />
        </div>
      </div>

      <p className="text-sm font-normal text-muted-foreground">{summary}</p>

      {state === "pending" ? (
        showActions ? (
          <div className="flex flex-wrap items-center gap-2 border-t border-border/35 pt-3">
            {onAccept ? (
              <Button size="sm" onClick={onAccept}>
                Accept handoff
              </Button>
            ) : null}
            {onDecline ? (
              <Button size="sm" variant="ghost" onClick={onDecline}>
                Decline
              </Button>
            ) : null}
            {meta ? (
              <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">{meta}</span>
            ) : null}
          </div>
        ) : meta ? (
          <p className="font-dotmatrix text-xs text-muted-foreground">{meta}</p>
        ) : null
      ) : state === "accepted" ? (
        <p className="flex items-center gap-1.5 border-t border-border/35 pt-3 text-sm font-normal text-rx-emerald" role="status">
          <CheckCircle size={15} weight="light" aria-hidden />
          Accepted by {toName}
          {meta ? (
            <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">{meta}</span>
          ) : null}
        </p>
      ) : (
        <p className="flex items-center gap-1.5 border-t border-border/35 pt-3 text-sm font-normal text-rx-rose" role="status">
          <Warning size={15} weight="light" aria-hidden />
          Declined by {toName}
          <Badge variant="outline" className="ml-auto font-dotmatrix text-[0.65rem]">
            declined
          </Badge>
        </p>
      )}
    </section>
  )
}

export { HandoffPanel }
