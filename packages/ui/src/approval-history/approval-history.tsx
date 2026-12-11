import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  ClockIcon as Clock,
  HourglassIcon as Hourglass,
  ListChecksIcon as ListChecks,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import { approvalHistoryVariants } from "./approval-history.variants"
import type { ApprovalDecisionKind, ApprovalHistoryProps } from "./approval-history.types"

type Filter = "all" | ApprovalDecisionKind

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "approved", label: "Approved" },
  { value: "denied", label: "Denied" },
  { value: "expired", label: "Expired" },
  { value: "pending", label: "Pending" },
]

const DECISION_BADGE: Record<ApprovalDecisionKind, { variant: "default" | "secondary" | "outline" | "destructive"; label: string }> = {
  approved: { variant: "default", label: "APPROVED" },
  denied: { variant: "destructive", label: "DENIED" },
  expired: { variant: "outline", label: "EXPIRED" },
  pending: { variant: "secondary", label: "PENDING" },
}

function DecisionIcon({ kind }: { kind: ApprovalDecisionKind }) {
  const cls = "size-4 shrink-0"
  if (kind === "approved") return <CheckCircle size={16} weight="light" aria-hidden className={cn(cls, "text-rx-emerald")} />
  if (kind === "denied") return <XCircle size={16} weight="light" aria-hidden className={cn(cls, "text-rx-rose")} />
  if (kind === "expired") return <Clock size={16} weight="light" aria-hidden className={cn(cls, "text-muted-foreground")} />
  return <Hourglass size={16} weight="light" aria-hidden className={cn(cls, "text-rx-amber")} />
}

function initials(name: string) {
  return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase() || "?"
}

function ApprovalHistory({ decisions, title = "Approval history", subtitle, onSelect, density = "comfortable", className }: ApprovalHistoryProps) {
  const [filter, setFilter] = React.useState<Filter>("all")
  const filtered = filter === "all" ? decisions : decisions.filter((d) => d.decision === filter)

  return (
    <AgentSurface data-slot="approval-history" aria-label={title} className={cn(approvalHistoryVariants({ density }), className)}>
      <AgentSurfaceHeader
        icon={<ListChecks size={16} weight="light" aria-hidden className="text-foreground" />}
        title={title}
        subtitle={subtitle}
        right={
          <Badge key={decisions.length} variant="outline" className="s02-pop-in font-dotmatrix text-[0.65rem]">
            {decisions.length} DECISIONS
          </Badge>
        }
      />
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter decisions">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={filter === f.value}
            data-active={filter === f.value || undefined}
            onClick={() => setFilter(f.value)}
            className={cn(
              "min-h-11 rounded-lg px-2.5 text-xs font-normal outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.97] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-8",
              filter === f.value ? "bg-foreground text-background" : "bg-muted/50 text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {filtered.length} decisions shown
      </p>
      {filtered.length === 0 ? (
        <p className="s02-pop-in rounded-lg bg-muted/40 px-3 py-6 text-center text-sm font-normal text-muted-foreground">
          No {filter === "all" ? "" : `${filter} `}decisions to show.
        </p>
      ) : (
        <ol key={filter} className="s02-list-in flex flex-col gap-1.5">
          {filtered.map((d) => {
            const badge = DECISION_BADGE[d.decision]
            const row = (
              <>
                <span key={d.decision} className="s02-check-pop grid shrink-0 place-items-center">
                  <DecisionIcon kind={d.decision} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-normal text-foreground">{d.title}</span>
                  {d.detail ? <span className="block truncate text-xs font-normal text-muted-foreground">{d.detail}</span> : null}
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <Avatar size="sm">
                    <AvatarFallback>{initials(d.actor)}</AvatarFallback>
                  </Avatar>
                  <span className="hidden font-dotmatrix text-[0.65rem] text-muted-foreground sm:block">{d.actor}</span>
                  <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{d.time}</span>
                  <Badge variant={badge.variant} className="font-dotmatrix text-[0.58rem]">
                    {badge.label}
                  </Badge>
                </span>
              </>
            )
            return (
              <li key={d.id}>
                {onSelect ? (
                  <button
                    type="button"
                    onClick={() => onSelect(d)}
                    aria-label={`${d.title}, ${d.decision} by ${d.actor}`}
                    className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted/40 active:scale-[0.995] focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {row}
                  </button>
                ) : (
                  <div className="flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 py-2">{row}</div>
                )}
              </li>
            )
          })}
        </ol>
      )}
    </AgentSurface>
  )
}

export { ApprovalHistory }
