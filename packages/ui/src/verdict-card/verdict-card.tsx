import * as React from "react"
import {
  ArrowUpRightIcon as ArrowUpRight,
  CircleCheckIcon as CheckCircle,
  ClockIcon as Clock,
  ScalesIcon as Scales,
  TriangleAlertIcon as Warning,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { verdictCardVariants, type VerdictCardVariantProps } from "./verdict-card.variants"
import type { VerdictCardProps, VerdictOutcome } from "./verdict-card.types"

const OUTCOME_META: Record<
  VerdictOutcome,
  { label: string; tileClass: string; badgeClass: string; textClass: string }
> = {
  approved: {
    label: "Approved",
    tileClass: "bg-rx-emerald/15 text-rx-emerald",
    badgeClass: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
    textClass: "text-rx-emerald",
  },
  rejected: {
    label: "Rejected",
    tileClass: "bg-rx-rose/15 text-rx-rose",
    badgeClass: "border-rx-rose/30 bg-rx-rose/15 text-rx-rose",
    textClass: "text-rx-rose",
  },
  "needs-review": {
    label: "Needs review",
    tileClass: "bg-rx-amber/15 text-rx-amber",
    badgeClass: "border-rx-amber/30 bg-rx-amber/15 text-rx-amber",
    textClass: "text-rx-amber",
  },
  escalated: {
    label: "Escalated",
    tileClass: "bg-rx-violet/15 text-rx-violet",
    badgeClass: "border-rx-violet/30 bg-rx-violet/15 text-rx-violet",
    textClass: "text-rx-violet",
  },
}

function OutcomeIcon({ outcome }: { outcome: VerdictOutcome }) {
  const props = { size: 22, weight: "light" as const, "aria-hidden": true }
  switch (outcome) {
    case "approved":
      return <CheckCircle {...props} />
    case "rejected":
      return <XCircle {...props} />
    case "needs-review":
      return <Warning {...props} />
    default:
      return <ArrowUpRight {...props} />
  }
}

function initialsFor(decider: VerdictCardProps["decidedBy"]) {
  if (decider.initials) return decider.initials.slice(0, 2).toUpperCase()
  return decider.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function VerdictCard({
  title,
  summary,
  outcome,
  decidedBy,
  decidedAt,
  reasons = [],
  confidence,
  defaultReasonsOpen = true,
  className,
  variant,
  size,
  ...props
}: VerdictCardProps & VerdictCardVariantProps) {
  const [reasonsOpen, setReasonsOpen] = React.useState(defaultReasonsOpen)
  const meta = OUTCOME_META[outcome]
  const clampedConfidence =
    confidence === undefined ? null : Math.max(0, Math.min(100, Math.round(confidence)))

  return (
    <section
      data-slot="verdict-card"
      data-outcome={outcome}
      aria-label={`Verdict: ${meta.label}`}
      className={cn(verdictCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3.5">
        <span
          aria-hidden
          className={cn("flex size-12 shrink-0 items-center justify-center rounded-2xl", meta.tileClass)}
        >
          <OutcomeIcon outcome={outcome} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={cn("font-dotmatrix text-[0.65rem]", meta.badgeClass)}>
              {meta.label.toUpperCase()}
            </Badge>
            {clampedConfidence !== null ? (
              <span className={cn("font-dotmatrix text-xs tabular-nums", meta.textClass)}>
                {clampedConfidence}% CONFIDENT
              </span>
            ) : null}
          </div>
          <h3 className="mt-2 text-base font-semibold text-foreground">{title}</h3>
          <p className="mt-1 text-sm font-normal leading-relaxed text-muted-foreground">{summary}</p>
        </div>
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/25 pt-3.5">
        <Avatar size="sm" className="size-7 shrink-0 rounded-full">
          <AvatarFallback className="rounded-full bg-muted font-dotmatrix text-[0.65rem] text-foreground">
            {initialsFor(decidedBy)}
          </AvatarFallback>
        </Avatar>
        <span className="min-w-0 text-xs font-normal text-foreground">
          {decidedBy.name}
          {decidedBy.role ? (
            <span className="text-muted-foreground"> · {decidedBy.role}</span>
          ) : null}
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
          <Clock size={13} weight="light" aria-hidden />
          {decidedAt}
        </span>
      </div>

      {reasons.length > 0 ? (
        <div>
          <Button
            type="button"
            size="xs"
            variant="ghost"
            aria-expanded={reasonsOpen}
            onClick={() => setReasonsOpen((prev) => !prev)}
            className="min-h-11 gap-1.5 px-0 font-dotmatrix text-[0.7rem] text-brand sm:min-h-8"
          >
            <Scales size={13} weight="light" aria-hidden />
            {reasonsOpen ? "HIDE REASONS" : `SHOW ${reasons.length} REASONS`}
          </Button>
          <div
            data-reasons-open={reasonsOpen}
            aria-hidden={!reasonsOpen}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-[250ms] ease-[var(--ease-smooth)] motion-reduce:transition-none",
              reasonsOpen ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <ul className="mt-2 flex flex-col gap-1.5">
                {reasons.map((reason) => (
                  <li key={reason} className="flex min-w-0 items-start gap-2 text-xs font-normal leading-relaxed text-muted-foreground">
                    <CheckCircle
                      size={14}
                      weight="light"
                      aria-hidden
                      className={cn("mt-0.5 shrink-0", meta.textClass)}
                    />
                    <span className="min-w-0">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}

export { VerdictCard }
