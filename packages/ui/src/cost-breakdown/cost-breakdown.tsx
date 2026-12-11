import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { ChartBarIcon as ChartBar } from "@kumi/icons"

import { cn } from "@kumi/utils"

export const costBreakdownVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 p-3 text-xs", default: "", lg: "gap-4 p-5" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)
export type CostBreakdownVariantProps = VariantProps<typeof costBreakdownVariants>

export type CostBreakdownTone = "brand" | "sky" | "emerald" | "amber" | "rose" | "violet" | "cyan" | "orange"

export interface CostBreakdownItem {
  /** Row label, e.g. a model or tool name. */
  label: string
  /** Spend for this row. */
  cost: number
  /** Calls behind this row's spend. */
  calls?: number
  /** Tokens behind this row's spend. */
  tokens?: number
  /** Bar fill tone; defaults rotate through telemetry hues. */
  tone?: CostBreakdownTone
}

export interface CostBreakdownProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Panel heading. Defaults to "Cost breakdown". */
  title?: string
  /** Breakdown rows, rendered in the order given. */
  items: CostBreakdownItem[]
  /** Formats money for display. Defaults to USD with two decimals. */
  formatValue?: (value: number) => string
  /** Message when `items` is empty. */
  emptyLabel?: string
}

const TONE_CLASS: Record<CostBreakdownTone, string> = {
  brand: "bg-brand",
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  violet: "bg-rx-violet",
  cyan: "bg-rx-cyan",
  orange: "bg-rx-orange",
}
const TONE_ROTATION: CostBreakdownTone[] = ["brand", "sky", "violet", "emerald", "amber", "cyan", "orange", "rose"]

function formatCompact(value: number) {
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function CostBreakdown({
  title = "Cost breakdown",
  items,
  formatValue,
  emptyLabel = "No cost recorded yet.",
  variant,
  size,
  className,
  ...props
}: CostBreakdownProps & CostBreakdownVariantProps) {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const format = formatValue ?? ((value: number) => `$${value.toFixed(2)}`)
  const total = items.reduce((sum, item) => sum + Math.max(0, item.cost), 0)
  const max = items.reduce((best, item) => Math.max(best, item.cost), 0)

  return (
    <div data-slot="cost-breakdown" className={cn(costBreakdownVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <ChartBar size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          <span key={total} className="s02-reveal inline-block">{format(total)} TOTAL</span>
        </p>
      </div>

      {items.length === 0 ? (
        <p className="s02-reveal rounded-lg border border-border/35 bg-muted/40 px-3 py-2 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <>
          <ul className="grid gap-3 overscroll-contain">
            {items.map((item, index) => {
              const share = total > 0 ? Math.round((Math.max(0, item.cost) / total) * 100) : 0
              const width = max > 0 ? Math.max(2, (Math.max(0, item.cost) / max) * 100) : 0
              const tone = item.tone ?? TONE_ROTATION[index % TONE_ROTATION.length]
              return (
                <li
                  key={`${item.label}-${index}`}
                  data-label={item.label}
                  style={{ animationDelay: `${Math.min(index * 40, 240)}ms` }}
                  className="s02-reveal grid gap-1"
                >
                  <div className="flex min-w-0 items-baseline justify-between gap-3">
                    <span title={item.label} className="min-w-0 truncate text-sm font-normal text-foreground">{item.label}</span>
                    <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-foreground tabular-nums">{format(item.cost)}</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={share}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${item.label} share`}
                    aria-valuetext={`${format(item.cost)}, ${share}% of total`}
                    className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
                  >
                    <span
                      data-slot="cost-bar-fill"
                      data-ready={mounted ? "true" : "false"}
                      className={cn("block h-full rounded-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none", TONE_CLASS[tone])}
                      style={{
                        width: `${mounted ? width : 0}%`,
                        transitionDelay: `${Math.min(index * 40, 240)}ms`,
                      }}
                    />
                  </div>
                  <p className="font-dotmatrix text-[0.65rem] tracking-widest whitespace-nowrap text-muted-foreground tabular-nums uppercase">
                    {share}%{item.calls !== undefined ? ` · ${formatCompact(item.calls)} calls` : ""}{item.tokens !== undefined ? ` · ${formatCompact(item.tokens)} tok` : ""}
                  </p>
                </li>
              )
            })}
          </ul>
          <div className="flex min-w-0 items-baseline justify-between gap-3 border-t border-border/35 pt-2.5 transition-colors duration-200 ease-[var(--ease-snappy)]">
            <span className="text-sm font-normal text-foreground">Total</span>
            <span className="shrink-0 font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">{format(total)}</span>
          </div>
        </>
      )}
    </div>
  )
}
export { CostBreakdown }
