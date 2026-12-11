import { useState } from "react"
import {
  InfoIcon as Info,
  TriangleAlertIcon as Warning,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { lintResultCardVariants, type LintResultCardVariantProps } from "./lint-result-card.variants"
import type {
  LintResultCardFinding,
  LintResultCardProps,
  LintResultCardSeverity,
} from "./lint-result-card.types"

const SEVERITY_BADGE: Record<LintResultCardSeverity, "destructive" | "secondary" | "outline"> = {
  error: "destructive",
  warning: "secondary",
  info: "outline",
}

const SEVERITY_TONE: Record<LintResultCardSeverity, string> = {
  error: "bg-rx-rose/15 text-foreground",
  warning: "bg-rx-amber/15 text-foreground",
  info: "bg-muted",
}

function SeverityIcon({ severity }: { severity: LintResultCardSeverity }) {
  if (severity === "error") return <XCircle size={16} weight="light" aria-hidden className="shrink-0" />
  if (severity === "warning") return <Warning size={16} weight="light" aria-hidden className="shrink-0" />
  return <Info size={16} weight="light" aria-hidden className="shrink-0" />
}

function locationOf(finding: LintResultCardFinding) {
  if (!finding.file) return null
  const line = finding.line !== undefined ? `:${finding.line}` : ""
  const column = finding.column !== undefined ? `:${finding.column}` : ""
  return `${finding.file}${line}${column}`
}

function LintResultCard({
  findings,
  title = "Lint results",
  onFindingSelect,
  variant,
  density,
  className,
  ...props
}: LintResultCardProps & LintResultCardVariantProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const errors = findings.filter((f) => f.severity === "error").length
  const warnings = findings.filter((f) => f.severity === "warning").length
  const infos = findings.filter((f) => f.severity === "info").length

  return (
    <div data-slot="lint-result-card" className={cn(lintResultCardVariants({ variant, density }), className)} {...props}>
      <div className="flex items-center gap-2">
        <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</h3>
        <span
          key={`${errors}-${warnings}-${infos}`}
          className="s02-pop-in shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums motion-reduce:animate-none"
        >
          {errors}e · {warnings}w · {infos}i
        </span>
      </div>

      {findings.length === 0 ? (
        <p className="s02-pop-in mt-3 text-sm font-normal text-muted-foreground motion-reduce:animate-none">No lint findings.</p>
      ) : (
        <ul className="s02-list-in mt-3 flex flex-col divide-y divide-border/35" aria-label={title}>
          {findings.map((finding) => {
            const location = locationOf(finding)
            const selected = selectedId === finding.id
            const row = (
              <>
                <span
                  key={finding.severity}
                  className={cn(
                    "s02-pop-in grid size-6 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none motion-reduce:transition-none",
                    SEVERITY_TONE[finding.severity],
                  )}
                >
                  <SeverityIcon severity={finding.severity} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-normal text-foreground">{finding.message}</span>
                  <span className="mt-0.5 block truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                    {finding.rule}
                    {location ? ` · ${location}` : ""}
                  </span>
                </span>
                <Badge
                  variant={SEVERITY_BADGE[finding.severity]}
                  className="shrink-0 font-dotmatrix text-[0.65rem] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                >
                  {finding.severity}
                </Badge>
              </>
            )

            return (
              <li key={finding.id} data-severity={finding.severity} data-selected={selected || undefined}>
                {onFindingSelect ? (
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setSelectedId(selected ? null : finding.id)
                      onFindingSelect(finding)
                    }}
                    className={cn(
                      "flex min-h-11 w-full min-w-0 items-center gap-2.5 rounded-lg py-2 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.995] motion-reduce:transition-none sm:min-h-0",
                      selected && "bg-accent/70",
                    )}
                  >
                    {row}
                  </button>
                ) : (
                  <div className="flex min-w-0 items-center gap-2.5 py-2">{row}</div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { LintResultCard }
