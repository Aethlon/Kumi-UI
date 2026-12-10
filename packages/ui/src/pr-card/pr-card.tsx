import { GitPullRequest } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { prCardVariants, type PrCardVariantProps } from "./pr-card.variants"
import type { PrCardProps, PrCardStatus } from "./pr-card.types"

const STATUS_BADGE: Record<PrCardStatus, "secondary" | "outline" | "destructive" | "default"> = {
  open: "secondary",
  merged: "default",
  closed: "destructive",
  draft: "outline",
}

function PrCard({
  number,
  title,
  status = "open",
  author,
  branch,
  checks,
  additions,
  deletions,
  filesChanged,
  onOpen,
  variant,
  density,
  className,
  ...props
}: PrCardProps & PrCardVariantProps) {
  const checkPct = checks && checks.total > 0 ? Math.round((checks.passed / checks.total) * 100) : 0

  const header = (
    <>
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted/70 text-muted-foreground">
        <GitPullRequest size={16} weight="light" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-normal text-foreground">{title}</span>
        <span className="mt-0.5 block truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
          #{number}
          {author ? ` · ${author}` : ""}
          {branch ? ` · ${branch}` : ""}
        </span>
      </span>
      <Badge variant={STATUS_BADGE[status]} className="shrink-0 font-dotmatrix text-[0.65rem]">
        {status}
      </Badge>
    </>
  )

  return (
    <div data-slot="pr-card" className={cn(prCardVariants({ variant, density }), className)} {...props}>
      {onOpen ? (
        <button
          type="button"
          onClick={() => onOpen(number)}
          className="flex w-full min-w-0 items-start gap-2.5 rounded-lg text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-px"
        >
          {header}
        </button>
      ) : (
        <div className="flex min-w-0 items-start gap-2.5">{header}</div>
      )}

      {checks ? (
        <div className="mt-3">
          <div className="mb-1.5 flex items-center justify-between gap-2 font-dotmatrix text-[0.65rem] text-muted-foreground">
            <span>
              checks {checks.passed}/{checks.total} passed
              {(checks.failed ?? 0) > 0 ? ` · ${checks.failed} failed` : ""}
            </span>
            <span className="tabular-nums">{checkPct}%</span>
          </div>
          <Progress value={checkPct} aria-label={`${checks.passed} of ${checks.total} checks passed`} className="gap-0" />
        </div>
      ) : null}

      {additions !== undefined || deletions !== undefined || filesChanged !== undefined ? (
        <div className="mt-3 flex flex-wrap items-center gap-1.5 font-dotmatrix text-[0.65rem] tabular-nums">
          {additions !== undefined ? (
            <span className="rounded bg-rx-emerald/15 px-1.5 py-0.5 text-foreground">+{additions}</span>
          ) : null}
          {deletions !== undefined ? (
            <span className="rounded bg-rx-rose/15 px-1.5 py-0.5 text-foreground">−{deletions}</span>
          ) : null}
          {filesChanged !== undefined ? (
            <span className="text-muted-foreground">
              {filesChanged} {filesChanged === 1 ? "file" : "files"} changed
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { PrCard }
