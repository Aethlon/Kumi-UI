import type { HTMLAttributes } from "react"
import { ShieldWarningIcon as ShieldWarning } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"

export const riskPanelVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 text-xs", default: "", lg: "gap-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type RiskPanelVariantProps = VariantProps<typeof riskPanelVariants>

export type RiskPanelLevel = "low" | "medium" | "high" | "critical"

export interface RiskPanelRisk {
  id?: string
  title: string
  level: RiskPanelLevel
  likelihood: number
  impact: number
}

export interface RiskPanelProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  risks?: RiskPanelRisk[]
}

const LEVELS: RiskPanelLevel[] = ["critical", "high", "medium", "low"]

/* Level tint lives on the badge (the indicator) only; the printed
   Low / Medium / High / Critical word always carries the meaning. */
const LEVEL_BADGE: Record<RiskPanelLevel, string> = {
  low: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
  medium: "border-rx-amber/30 bg-rx-amber/15 text-rx-amber",
  high: "border-rx-orange/30 bg-rx-orange/15 text-rx-orange",
  critical: "border-rx-rose/30 bg-rx-rose/15 text-rx-rose",
}

const LEVEL_LABEL: Record<RiskPanelLevel, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
}

const LEVEL_COUNT_CLASS: Record<RiskPanelLevel, string> = {
  low: "text-rx-emerald",
  medium: "text-rx-amber",
  high: "text-rx-orange",
  critical: "text-rx-rose",
}

function RiskPanel({
  title = "Risk summary",
  risks = [],
  variant,
  size,
  className,
  ...props
}: RiskPanelProps & RiskPanelVariantProps) {
  const counts = LEVELS.map((level) => ({
    level,
    count: risks.filter((risk) => risk.level === level).length,
  }))
  const ranked = [...risks].sort(
    (a, b) => b.likelihood * b.impact - a.likelihood * a.impact,
  )

  return (
    <div
      data-slot="risk-panel"
      className={cn(riskPanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
          <ShieldWarning size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <span className="shrink-0 font-dotmatrix text-xs tabular-nums text-muted-foreground">
          {risks.length} risks
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {counts.map(({ level, count }) => (
          <div
            key={level}
            data-slot="risk-count"
            data-level={level}
            className="grid gap-0.5 rounded-lg border border-border/35 bg-muted/40 p-2 text-center"
          >
            <span
              key={count}
              className={cn(
                "font-dotmatrix text-xl tabular-nums motion-safe:animate-[s02-fade-in_180ms_var(--ease-snappy)_both]",
                LEVEL_COUNT_CLASS[level],
              )}
            >
              {count}
            </span>
            <span className="text-xs font-normal text-muted-foreground">{LEVEL_LABEL[level]}</span>
          </div>
        ))}
      </div>

      {ranked.length === 0 ? (
        <p className="font-normal text-muted-foreground">No risks recorded.</p>
      ) : (
        <ul className="s02-list-in grid gap-2 border-t border-border/35 pt-3">
          {ranked.map((risk) => (
            <li
              key={risk.id ?? risk.title}
              data-slot="risk-panel-item"
              className="flex min-w-0 flex-wrap items-center gap-2"
            >
              <span className="min-w-0 flex-1 truncate font-normal text-foreground">{risk.title}</span>
              <span className="shrink-0 font-dotmatrix text-xs tabular-nums text-muted-foreground">
                {Math.round(risk.likelihood)}x{Math.round(risk.impact)}=
                {Math.round(risk.likelihood * risk.impact)}
              </span>
              <Badge variant="outline" className={cn("shrink-0", LEVEL_BADGE[risk.level])}>
                {LEVEL_LABEL[risk.level]}
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { RiskPanel }
