import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  ClockIcon as Clock,
  ScalesIcon as Scales,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { decisionCardProVariants, type DecisionCardProVariantProps } from "./decision-card-pro.variants"
import type { DecisionCardProProps, DecisionStatus } from "./decision-card-pro.types"

const STATUS_META: Record<DecisionStatus, { label: string; badgeClass: string }> = {
  implemented: {
    label: "Implemented",
    badgeClass: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
  },
  proposed: {
    label: "Proposed",
    badgeClass: "border-rx-sky/30 bg-rx-sky/15 text-rx-sky",
  },
  superseded: {
    label: "Superseded",
    badgeClass: "border-border/35 bg-muted/50 text-muted-foreground",
  },
}

function initialsFor(owner: DecisionCardProProps["owner"]) {
  if (owner.initials) return owner.initials.slice(0, 2).toUpperCase()
  return owner.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function DecisionCardPro({
  title,
  chosen,
  rationale,
  alternatives = [],
  consequences = [],
  owner,
  decidedAt,
  status = "implemented",
  defaultAlternativesOpen = false,
  className,
  variant,
  size,
  ...props
}: DecisionCardProProps & DecisionCardProVariantProps) {
  const [alternativesOpen, setAlternativesOpen] = React.useState(defaultAlternativesOpen)
  const alternativesId = React.useId()
  const meta = STATUS_META[status]

  return (
    <article
      data-slot="decision-card-pro"
      data-status={status}
      className={cn(decisionCardProVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand"
        >
          <Scales size={18} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          <p className="mt-1 font-dotmatrix text-[0.68rem] text-muted-foreground uppercase">
            Decision record
          </p>
        </div>
        <Badge variant="outline" className={cn("shrink-0 font-dotmatrix text-[0.65rem]", meta.badgeClass)}>
          {meta.label.toUpperCase()}
        </Badge>
      </div>

      <div className="rounded-xl bg-muted/40 px-3.5 py-3 ring-1 ring-border/35">
        <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Decision</p>
        <p className="mt-1 text-sm font-normal text-foreground">{chosen}</p>
      </div>

      <div>
        <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Rationale</p>
        <p className="mt-1 text-sm font-normal leading-relaxed text-muted-foreground">{rationale}</p>
      </div>

      {alternatives.length > 0 ? (
        <div className="border-t border-border/25 pt-3">
          <Button
            type="button"
            size="xs"
            variant="ghost"
            aria-expanded={alternativesOpen}
            aria-controls={alternativesId}
            onClick={() => setAlternativesOpen((prev) => !prev)}
            className="min-h-11 px-0 font-dotmatrix text-[0.7rem] text-foreground"
          >
            {alternativesOpen ? "HIDE ALTERNATIVES" : `SHOW ${alternatives.length} ALTERNATIVES CONSIDERED`}
          </Button>
          <div
            id={alternativesId}
            data-slot="decision-card-pro-alternatives"
            data-state={alternativesOpen ? "open" : "closed"}
            aria-hidden={!alternativesOpen}
            inert={!alternativesOpen}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              alternativesOpen ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
            )}
          >
            <ul className="flex min-h-0 flex-col gap-1.5 overflow-hidden pt-2">
              {alternatives.map((alternative) => (
                <li
                  key={alternative.id}
                  data-chosen={alternative.chosen || undefined}
                  className={cn(
                    "flex min-w-0 items-start gap-2.5 rounded-lg px-3 py-2.5 ring-1 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    alternative.chosen
                      ? "bg-rx-emerald/[0.07] ring-rx-emerald/30"
                      : "bg-muted/40 ring-border/25",
                  )}
                >
                  {alternative.chosen ? (
                    <CheckCircle size={16} weight="light" aria-hidden className="mt-0.5 shrink-0 text-rx-emerald" />
                  ) : (
                    <XCircle size={16} weight="light" aria-hidden className="mt-0.5 shrink-0 text-muted-foreground" />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-normal text-foreground">{alternative.label}</span>
                      <span className="font-dotmatrix text-[0.62rem] text-muted-foreground uppercase">
                        {alternative.chosen ? "Chosen" : "Rejected"}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-xs font-normal leading-relaxed text-muted-foreground">
                      {alternative.tradeoff}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {consequences.length > 0 ? (
        <div className="border-t border-border/25 pt-3">
          <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            Consequences
          </p>
          <ul className="mt-1.5 flex flex-col gap-1">
            {consequences.map((item) => (
              <li key={item} className="flex min-w-0 items-start gap-2 text-xs font-normal leading-relaxed text-muted-foreground">
                <span aria-hidden className="mt-[7px] size-1 shrink-0 rounded-full bg-muted-foreground" />
                <span className="min-w-0">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-wrap items-center gap-2.5 border-t border-border/25 pt-3">
        <Avatar size="sm" className="size-7 shrink-0 rounded-full">
          <AvatarFallback className="rounded-full bg-muted font-dotmatrix text-[0.65rem] text-foreground">
            {initialsFor(owner)}
          </AvatarFallback>
        </Avatar>
        <span className="min-w-0 text-xs font-normal text-foreground">
          {owner.name}
          {owner.role ? <span className="text-muted-foreground"> · {owner.role}</span> : null}
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
          <Clock size={13} weight="light" aria-hidden />
          {decidedAt}
        </span>
      </div>
    </article>
  )
}

export { DecisionCardPro }
