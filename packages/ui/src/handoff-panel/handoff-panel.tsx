import {
  ArrowRightIcon as ArrowRight,
  CircleCheckIcon as CheckCircle,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"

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
        className="grid size-8 shrink-0 place-items-center rounded-full border border-border/35 bg-muted/60 font-dotmatrix text-xs text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]"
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
  const reveal = (open: boolean) =>
    cn(
      "grid opacity-0 grid-rows-[0fr] transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
      open && "grid-rows-[1fr] opacity-100",
    )

  return (
    <section
      data-slot="handoff-panel"
      data-state={state}
      aria-label={`Handoff from ${fromName} to ${toName}`}
      className={cn(handoffPanelVariants({ variant }), "group transition-colors duration-200 ease-[var(--ease-snappy)]", className)}
    >
      <div className="flex items-center gap-2.5">
        <div className="min-w-0 flex-1">
          <AgentChip name={fromName} role={fromRole} />
        </div>
        <ArrowRight
          size={16}
          weight="light"
          aria-hidden
          className="shrink-0 text-muted-foreground transition-[color,transform] duration-200 ease-[var(--ease-snappy)] group-data-[state=accepted]:translate-x-0.5 group-data-[state=accepted]:text-rx-emerald group-data-[state=declined]:text-rx-rose"
        />
        <div className="min-w-0 flex-1">
          <AgentChip name={toName} role={toRole} />
        </div>
      </div>

      <p className="text-sm font-normal text-muted-foreground">{summary}</p>

      <div className="grid">
        {onAccept || onDecline ? (
          <div
            data-region="actions"
            data-open={state === "pending"}
            aria-hidden={state !== "pending"}
            inert={state !== "pending"}
            className={reveal(state === "pending")}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="flex flex-wrap items-center gap-2 border-t border-border/35 pt-3">
                {onAccept ? (
                  <Button size="sm" onClick={onAccept} className="min-h-11 active:scale-[0.98] sm:min-h-7">
                    Accept handoff
                  </Button>
                ) : null}
                {onDecline ? (
                  <Button size="sm" variant="ghost" onClick={onDecline} className="min-h-11 active:scale-[0.98] sm:min-h-7">
                    Decline
                  </Button>
                ) : null}
                {meta && state === "pending" ? (
                  <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">{meta}</span>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        {!showActions && meta ? (
          <div
            data-region="meta"
            data-open={state === "pending"}
            aria-hidden={state !== "pending"}
            inert={state !== "pending"}
            className={reveal(state === "pending")}
          >
            <div className="min-h-0 overflow-hidden">
              {meta && state === "pending" ? (
                <p className="font-dotmatrix text-xs text-muted-foreground">{meta}</p>
              ) : null}
            </div>
          </div>
        ) : null}

        <div
          data-region="accepted"
          data-open={state === "accepted"}
          aria-hidden={state !== "accepted"}
          inert={state !== "accepted"}
          className={reveal(state === "accepted")}
        >
          <div className="min-h-0 overflow-hidden">
            <p className="flex items-center gap-1.5 border-t border-border/35 pt-3 text-sm font-normal text-muted-foreground" role="status">
              <span key={state === "accepted" ? "accepted" : "idle"} className="s02-check-pop inline-flex text-rx-emerald motion-reduce:animate-none">
                <CheckCircle size={15} weight="light" aria-hidden />
              </span>
              Accepted by {toName}
              {meta && state === "accepted" ? (
                <span className="ml-auto font-dotmatrix text-xs text-muted-foreground">{meta}</span>
              ) : null}
            </p>
          </div>
        </div>

        <div
          data-region="declined"
          data-open={state === "declined"}
          aria-hidden={state !== "declined"}
          inert={state !== "declined"}
          className={reveal(state === "declined")}
        >
          <div className="min-h-0 overflow-hidden">
            <p className="flex items-center gap-1.5 border-t border-border/35 pt-3 text-sm font-normal text-muted-foreground" role="status">
              <span key={state === "declined" ? "declined" : "idle"} className="s02-check-pop inline-flex text-rx-rose motion-reduce:animate-none">
                <Warning size={15} weight="light" aria-hidden />
              </span>
              Declined by {toName}
              <Badge variant="outline" className="ml-auto bg-rx-rose/12 font-dotmatrix text-[0.65rem] text-rx-rose ring-1 ring-rx-rose/25">
                declined
              </Badge>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export { HandoffPanel }
