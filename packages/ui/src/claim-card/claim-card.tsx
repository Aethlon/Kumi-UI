import * as React from "react"
import {
  CircleCheckIcon as CheckCircle,
  FileTextIcon as FileText,
  MinusCircleIcon as MinusCircle,
  QuestionIcon as Question,
  ScalesIcon as Scales,
  ThumbsDownIcon as ThumbsDown,
  ThumbsUpIcon as ThumbsUp,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { claimCardVariants, type ClaimCardVariantProps } from "./claim-card.variants"
import type { ClaimCardProps, ClaimVerdict } from "./claim-card.types"

const VERDICT_META: Record<ClaimVerdict, { label: string; badgeClass: string; iconClass: string }> = {
  supported: {
    label: "Supported",
    badgeClass: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
    iconClass: "text-rx-emerald",
  },
  refuted: {
    label: "Refuted",
    badgeClass: "border-rx-rose/30 bg-rx-rose/15 text-rx-rose",
    iconClass: "text-rx-rose",
  },
  contested: {
    label: "Contested",
    badgeClass: "border-rx-amber/30 bg-rx-amber/15 text-rx-amber",
    iconClass: "text-rx-amber",
  },
  unverified: {
    label: "Unverified",
    badgeClass: "border-border/35 bg-muted/50 text-muted-foreground",
    iconClass: "text-muted-foreground",
  },
}

function VerdictIcon({ verdict }: { verdict: ClaimVerdict }) {
  const props = { size: 16, weight: "light" as const, "aria-hidden": true }
  switch (verdict) {
    case "supported":
      return <CheckCircle {...props} />
    case "refuted":
      return <XCircle {...props} />
    case "contested":
      return <Scales {...props} />
    default:
      return <Question {...props} />
  }
}

function ClaimCard({
  claim,
  verdict,
  supportCount,
  opposeCount = 0,
  confidence,
  rationale,
  sources = [],
  className,
  variant,
  size,
  ...props
}: ClaimCardProps & ClaimCardVariantProps) {
  const [expanded, setExpanded] = React.useState(false)
  const meta = VERDICT_META[verdict]
  const clampedConfidence =
    confidence === undefined ? null : Math.max(0, Math.min(100, Math.round(confidence)))
  const hasDetails = rationale !== undefined || sources.length > 0

  return (
    <article
      data-slot="claim-card"
      data-verdict={verdict}
      className={cn(claimCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className={cn("mt-0.5 shrink-0", meta.iconClass)}>
          <VerdictIcon verdict={verdict} />
        </span>
        <p className="min-w-0 flex-1 text-sm font-normal leading-relaxed text-foreground">{claim}</p>
        <Badge
          key={meta.label}
          variant="outline"
          className={cn("s02-overlay-in shrink-0 font-dotmatrix text-[0.65rem]", meta.badgeClass)}
        >
          {meta.label.toUpperCase()}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/25 pt-3">
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-xs text-rx-emerald tabular-nums">
          <ThumbsUp size={14} weight="light" aria-hidden />
          {supportCount} SUPPORTING
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-xs text-rx-rose tabular-nums">
          <ThumbsDown size={14} weight="light" aria-hidden />
          {opposeCount} OPPOSING
        </span>
        {clampedConfidence !== null ? (
          <span className="inline-flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            <MinusCircle size={14} weight="light" aria-hidden />
            {clampedConfidence}% CONFIDENT
          </span>
        ) : null}
      </div>

      {rationale ? (
        <p className="text-xs font-normal leading-relaxed text-muted-foreground">{rationale}</p>
      ) : null}

      {hasDetails ? (
        <div>
          <Button
            type="button"
            size="xs"
            variant="ghost"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="max-sm:min-h-11 px-0 font-dotmatrix text-[0.7rem] text-brand"
          >
            {expanded ? "HIDE SOURCES" : `SHOW ${sources.length} SOURCES`}
          </Button>
          <div
            data-expanded={expanded}
              aria-hidden={!expanded}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                {sources.length > 0 ? (
                  <ul className="s02-list-in mt-2 flex flex-col gap-1.5">
                    {sources.map((source) => (
                      <li
                        key={source}
                        className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg bg-muted/40 px-2.5 py-1.5 text-xs font-normal text-muted-foreground"
                      >
                        <FileText size={13} weight="light" aria-hidden className="shrink-0" />
                        <span className="truncate">{source}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </article>
  )
}

export { ClaimCard }
