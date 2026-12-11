import type { HTMLAttributes } from "react"
import { TriangleAlertIcon as Warning } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"

export const riskListVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 text-xs", default: "", lg: "gap-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type RiskListVariantProps = VariantProps<typeof riskListVariants>

export type RiskListLevel = "low" | "medium" | "high" | "critical"

export interface RiskListItem {
  id?: string
  title: string
  level: RiskListLevel
  likelihood: number
  impact: number
  owner?: string
}

export interface RiskListProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  risks?: RiskListItem[]
}

/* Level tint lives on the badge (the indicator) only; the printed
   Low / Medium / High / Critical word always carries the meaning. */
const LEVEL_BADGE: Record<RiskListLevel, string> = {
  low: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
  medium: "border-rx-amber/30 bg-rx-amber/15 text-rx-amber",
  high: "border-rx-orange/30 bg-rx-orange/15 text-rx-orange",
  critical: "border-rx-rose/30 bg-rx-rose/15 text-rx-rose",
}

const LEVEL_LABEL: Record<RiskListLevel, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
}

function RiskList({
  title = "Risks",
  risks = [],
  variant,
  size,
  className,
  ...props
}: RiskListProps & RiskListVariantProps) {
  return (
    <div
      data-slot="risk-list"
      className={cn(riskListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
          <Warning size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <span className="shrink-0 font-dotmatrix text-xs tabular-nums text-muted-foreground">
          {risks.length} risks
        </span>
      </div>

      {risks.length === 0 ? (
        <p className="font-normal text-muted-foreground">No risks to show.</p>
      ) : (
        <ul className="s02-list-in grid">
          {risks.map((risk) => (
            <li
              key={risk.id ?? risk.title}
              data-slot="risk-list-item"
              data-level={risk.level}
              className="flex min-w-0 flex-wrap items-center gap-2 border-b border-border/35 py-2.5 first:pt-0 last:border-b-0 last:pb-0"
            >
              <span className="min-w-0 flex-1 basis-40">
                <span className="block truncate font-normal text-foreground">{risk.title}</span>
                {risk.owner ? (
                  <span className="block truncate text-xs font-normal text-muted-foreground">
                    Owner {risk.owner}
                  </span>
                ) : null}
              </span>
              <span className="shrink-0 font-dotmatrix text-xs tabular-nums text-muted-foreground">
                L{Math.round(risk.likelihood)} I{Math.round(risk.impact)}
              </span>
              <span className="shrink-0 rounded-md border border-border/35 bg-muted/50 px-1.5 py-0.5 font-dotmatrix text-xs tabular-nums text-foreground">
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

export { RiskList }
