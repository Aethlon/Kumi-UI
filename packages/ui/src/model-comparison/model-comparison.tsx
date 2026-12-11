import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowsLeftRightIcon as ArrowsLeftRight, CheckIcon as Check } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"

export const modelComparisonVariants = cva(
  "flex w-full max-w-xl flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ModelComparisonVariantProps = VariantProps<typeof modelComparisonVariants>

export interface ModelComparisonModel {
  id: string
  label: string
  provider?: string
  contextWindow?: number
  inputPricePer1M?: number
  outputPricePer1M?: number
  latencyMs?: number
  /** Quality score, 0–100. */
  quality?: number
}

export interface ModelComparisonProps extends React.HTMLAttributes<HTMLDivElement> {
  models: ModelComparisonModel[]
  title?: string
}

function formatContext(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`
  return String(value)
}

function formatPrice(value: number | undefined) {
  return value !== undefined ? `$${value.toFixed(2)}` : "—"
}

type Row = {
  label: string
  value: (model: ModelComparisonModel) => string
  best: (models: ModelComparisonModel[]) => string | undefined
  numeric: (model: ModelComparisonModel) => number | undefined
}

const ROWS: Row[] = [
  {
    label: "Context",
    value: (m) => (m.contextWindow !== undefined ? `${formatContext(m.contextWindow)} TOK` : "—"),
    best: (models) => {
      const present = models.filter((m) => m.contextWindow !== undefined)
      if (present.length < 2) return undefined
      return present.reduce((a, b) => ((b.contextWindow ?? 0) > (a.contextWindow ?? 0) ? b : a)).id
    },
    numeric: (m) => m.contextWindow,
  },
  {
    label: "Input / 1M",
    value: (m) => formatPrice(m.inputPricePer1M),
    best: (models) => {
      const present = models.filter((m) => m.inputPricePer1M !== undefined)
      if (present.length < 2) return undefined
      return present.reduce((a, b) => ((b.inputPricePer1M ?? Infinity) < (a.inputPricePer1M ?? Infinity) ? b : a)).id
    },
    numeric: (m) => m.inputPricePer1M,
  },
  {
    label: "Output / 1M",
    value: (m) => formatPrice(m.outputPricePer1M),
    best: (models) => {
      const present = models.filter((m) => m.outputPricePer1M !== undefined)
      if (present.length < 2) return undefined
      return present.reduce((a, b) => ((b.outputPricePer1M ?? Infinity) < (a.outputPricePer1M ?? Infinity) ? b : a)).id
    },
    numeric: (m) => m.outputPricePer1M,
  },
  {
    label: "Latency",
    value: (m) => (m.latencyMs !== undefined ? `${m.latencyMs.toLocaleString("en-US")}MS` : "—"),
    best: (models) => {
      const present = models.filter((m) => m.latencyMs !== undefined)
      if (present.length < 2) return undefined
      return present.reduce((a, b) => ((b.latencyMs ?? Infinity) < (a.latencyMs ?? Infinity) ? b : a)).id
    },
    numeric: (m) => m.latencyMs,
  },
  {
    label: "Quality",
    value: (m) => (m.quality !== undefined ? `${Math.round(m.quality)}/100` : "—"),
    best: (models) => {
      const present = models.filter((m) => m.quality !== undefined)
      if (present.length < 2) return undefined
      return present.reduce((a, b) => ((b.quality ?? 0) > (a.quality ?? 0) ? b : a)).id
    },
    numeric: (m) => m.quality,
  },
]

function ModelComparison({
  models,
  title = "Compare models",
  variant,
  size,
  className,
  ...props
}: ModelComparisonProps & ModelComparisonVariantProps) {
  return (
    <div data-slot="model-comparison" className={cn(modelComparisonVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <ArrowsLeftRight size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-normal text-muted-foreground">
          <Check size={12} weight="light" aria-hidden className="text-rx-emerald" />
          Best in row
        </span>
      </div>

      {models.length < 2 ? (
        <p className="s02-pop-in py-2 text-sm font-normal text-muted-foreground [animation-duration:var(--duration-menu)]">
          Add at least two models to compare.
        </p>
      ) : (
        <div className="-mx-1 overflow-x-auto overscroll-contain px-1">
          <table className="w-full min-w-[26.25rem] border-collapse text-left">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr className="border-b border-border/35">
                <th scope="col" className="py-2 pr-3 font-dotmatrix text-[0.7rem] font-normal tracking-wide text-muted-foreground uppercase">
                  Metric
                </th>
                {models.map((model) => (
                  <th key={model.id} scope="col" className="py-2 pr-3 last:pr-0">
                    <span className="block text-sm font-normal whitespace-nowrap text-foreground">{model.label}</span>
                    {model.provider ? (
                      <span className="block text-xs font-normal whitespace-nowrap text-muted-foreground">
                        {model.provider}
                      </span>
                    ) : null}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="s02-list-in">
              {ROWS.map((row) => {
                const bestId = row.best(models)
                return (
                  <tr
                    key={row.label}
                    className="border-b border-border/25 transition-colors duration-150 ease-[var(--ease-snappy)] last:border-0 hover:bg-muted/25 motion-reduce:transition-none"
                  >
                    <th scope="row" className="py-2 pr-3 text-xs font-normal whitespace-nowrap text-muted-foreground">
                      {row.label}
                    </th>
                    {models.map((model) => {
                      const isBest = bestId === model.id && row.numeric(model) !== undefined
                      return (
                        <td key={model.id} className="py-2 pr-3 last:pr-0">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 font-dotmatrix text-xs whitespace-nowrap tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                              isBest ? "text-rx-emerald" : "text-foreground",
                            )}
                          >
                            {isBest ? (
                              <Check size={12} weight="light" aria-hidden className="s02-check-pop" />
                            ) : null}
                            {row.value(model)}
                            {isBest ? <span className="sr-only">best</span> : null}
                          </span>
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {models.length >= 2 ? (
        <div className="s02-list-in flex flex-wrap gap-1.5" aria-label="Models compared" aria-live="polite">
          {models.map((model) => (
            <Badge key={model.id} variant="outline" className="transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none">
              {model.label}
            </Badge>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export { ModelComparison }
