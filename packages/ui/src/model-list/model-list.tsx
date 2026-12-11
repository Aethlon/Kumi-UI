import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CheckIcon as Check, CpuIcon as Cpu, ZapIcon as Lightning } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"

export const modelListVariants = cva(
  "flex w-full max-w-md flex-col gap-2 rounded-2xl border border-border/35 bg-card p-3 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-1.5 text-xs",
        default: "",
        lg: "gap-3",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ModelListVariantProps = VariantProps<typeof modelListVariants>

export interface ModelListItem {
  value: string
  label: string
  provider?: string
  tier?: string
  contextWindow?: number
  latencyMs?: number
  /** Blended or input price per 1M tokens, USD. */
  pricePer1M?: number
  disabled?: boolean
}

export interface ModelListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  models: ModelListItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string, model: ModelListItem | undefined) => void
  title?: string
}

function formatContext(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`
  return String(value)
}

function ModelList({
  models,
  value,
  defaultValue,
  onValueChange,
  title = "Models",
  variant,
  size,
  className,
  ...props
}: ModelListProps & ModelListVariantProps) {
  const [internalValue, setInternalValue] = React.useState<string | undefined>(defaultValue)
  const selectedValue = value ?? internalValue

  function select(model: ModelListItem) {
    if (model.disabled) return
    if (value === undefined) setInternalValue(model.value)
    onValueChange?.(model.value, model)
  }

  return (
    <div data-slot="model-list" className={cn(modelListVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-3 px-1 pt-1">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Cpu size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums" aria-live="polite">
          {models.length} MODELS
        </span>
      </div>

      {models.length === 0 ? (
        <p className="s02-pop-in px-1 py-3 text-sm font-normal text-muted-foreground [animation-duration:var(--duration-menu)]">
          No models available.
        </p>
      ) : (
        <ul className="s02-list-in grid gap-1.5 overscroll-contain" aria-label={title}>
          {models.map((model) => {
            const selected = model.value === selectedValue
            return (
              <li key={model.value}>
                <button
                  type="button"
                  aria-pressed={selected}
                  aria-label={`${model.label}${model.provider ? `, ${model.provider}` : ""}`}
                  disabled={model.disabled}
                  onClick={() => select(model)}
                  data-selected={selected || undefined}
                  className={cn(
                    "flex min-h-11 w-full min-w-0 items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-[background-color,border-color,transform,color] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100",
                    selected
                      ? "border-brand/60 bg-accent text-foreground"
                      : "border-border/35 bg-background text-foreground hover:bg-accent/70",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ease-[var(--ease-snappy)]",
                      selected ? "border-brand bg-brand text-brand-foreground" : "border-border/60 text-transparent",
                    )}
                  >
                    <Check size={12} weight="light" className={selected ? "s02-check-pop" : undefined} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="truncate text-sm font-normal">{model.label}</span>
                      {model.tier ? (
                        <Badge variant="outline" className="shrink-0">
                          {model.tier}
                        </Badge>
                      ) : null}
                    </span>
                    {model.provider ? (
                      <span className="block truncate text-xs font-normal text-muted-foreground">{model.provider}</span>
                    ) : null}
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-0.5">
                    {model.latencyMs !== undefined ? (
                      <span className="inline-flex items-center gap-1 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                        <Lightning size={12} weight="light" aria-hidden />
                        {model.latencyMs.toLocaleString("en-US")}MS
                      </span>
                    ) : null}
                    <span className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
                      {model.contextWindow !== undefined ? `${formatContext(model.contextWindow)} CTX` : ""}
                      {model.contextWindow !== undefined && model.pricePer1M !== undefined ? " · " : ""}
                      {model.pricePer1M !== undefined ? `$${model.pricePer1M.toFixed(2)}/1M` : ""}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { ModelList }
