import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { CheckIcon as Check, CpuIcon as Cpu, ZapIcon as Lightning } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const modelCardVariants = cva(
  "flex w-full flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)] transition-[border-color,background-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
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

export type ModelCardVariantProps = VariantProps<typeof modelCardVariants>

export interface ModelCardModel {
  value?: string
  label: string
  provider?: string
  tier?: string
  description?: string
  contextWindow: number
  /** Scale for the context bar, e.g. the largest window you offer. Defaults to contextWindow. */
  contextScale?: number
  inputPricePer1M?: number
  outputPricePer1M?: number
  latencyMs?: number
  qualityScore?: number
  tags?: string[]
}

export interface ModelCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  model: ModelCardModel
  selected?: boolean
  onSelect?: (model: ModelCardModel) => void
  selectLabel?: string
}

function formatContext(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`
  return String(value)
}

function ModelCard({
  model,
  selected = false,
  onSelect,
  selectLabel = "Select model",
  variant,
  size,
  className,
  ...props
}: ModelCardProps & ModelCardVariantProps) {
  const scale = Math.max(model.contextWindow, model.contextScale ?? model.contextWindow, 1)
  const contextPercent = Math.round((model.contextWindow / scale) * 100)

  return (
    <div
      data-slot="model-card"
      data-selected={selected || undefined}
      className={cn(
        modelCardVariants({ variant, size }),
        "s02-reveal motion-reduce:animate-none",
        selected && "border-brand/60",
        onSelect && "motion-safe:hover:border-border/60 motion-safe:hover:shadow-[var(--shadow-modal)]",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Cpu size={16} weight="light" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-normal text-foreground">{model.label}</p>
            {model.provider ? (
              <p className="truncate text-xs font-normal text-muted-foreground">{model.provider}</p>
            ) : null}
          </div>
        </div>
        {model.tier ? (
          <Badge variant="outline" className="shrink-0">
            {model.tier}
          </Badge>
        ) : null}
      </div>

      {model.description ? (
        <p className="text-xs font-normal text-muted-foreground">{model.description}</p>
      ) : null}

      <div>
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-xs font-normal text-muted-foreground">Context window</span>
          <span className="font-dotmatrix text-xs text-foreground tabular-nums">
            {formatContext(model.contextWindow)}
          </span>
        </div>
        <ProgressPrimitive.Root
          role="meter"
          value={model.contextWindow}
          min={0}
          max={scale}
          aria-label={`${model.label} context window`}
          aria-valuetext={`${formatContext(model.contextWindow)} tokens, ${contextPercent}% of ${formatContext(scale)} scale`}
          className="mt-1.5 w-full"
        >
          <ProgressTrack className="h-1.5">
            <ProgressIndicator className="bg-brand motion-reduce:transition-none [&>span]:hidden" />
          </ProgressTrack>
        </ProgressPrimitive.Root>
      </div>

      <dl className="grid grid-cols-3 gap-2 border-t border-border/35 pt-3">
        <div className="min-w-0">
          <dt className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Input</dt>
          <dd key={`in-${model.inputPricePer1M}`} className="s02-pop-in mt-0.5 truncate font-dotmatrix text-xs tabular-nums text-foreground motion-reduce:animate-none">
            {model.inputPricePer1M !== undefined ? `$${model.inputPricePer1M.toFixed(2)}` : "—"}
          </dd>
          <dd className="font-dotmatrix text-[0.65rem] text-muted-foreground">PER 1M</dd>
        </div>
        <div className="min-w-0">
          <dt className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Output</dt>
          <dd key={`out-${model.outputPricePer1M}`} className="s02-pop-in mt-0.5 truncate font-dotmatrix text-xs tabular-nums text-foreground motion-reduce:animate-none">
            {model.outputPricePer1M !== undefined ? `$${model.outputPricePer1M.toFixed(2)}` : "—"}
          </dd>
          <dd className="font-dotmatrix text-[0.65rem] text-muted-foreground">PER 1M</dd>
        </div>
        <div className="min-w-0">
          <dt className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Latency</dt>
          <dd key={`lat-${model.latencyMs}`} className="s02-pop-in mt-0.5 inline-flex items-center gap-1 font-dotmatrix text-xs tabular-nums text-foreground motion-reduce:animate-none">
            <Lightning size={12} weight="light" aria-hidden className="text-muted-foreground" />
            {model.latencyMs !== undefined ? `${model.latencyMs.toLocaleString("en-US")}MS` : "—"}
          </dd>
          <dd className="font-dotmatrix text-[0.65rem] text-muted-foreground">
            {model.qualityScore !== undefined ? `Q ${Math.round(model.qualityScore)}` : "PER RUN"}
          </dd>
        </div>
      </dl>

      {model.tags && model.tags.length > 0 ? (
        <ul className="s02-list-in flex flex-wrap gap-1.5" aria-label="Capabilities">
          {model.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="outline">{tag}</Badge>
            </li>
          ))}
        </ul>
      ) : null}

      {onSelect ? (
        <Button
          type="button"
          variant={selected ? "secondary" : "default"}
          size="sm"
          disabled={selected}
          onClick={() => onSelect(model)}
          aria-pressed={selected}
          className="mt-auto min-h-11 w-full sm:min-h-7"
        >
          {selected ? (
            <Check size={14} weight="light" aria-hidden className="s02-check-pop motion-reduce:animate-none" />
          ) : null}
          {selected ? "Selected" : selectLabel}
        </Button>
      ) : null}
    </div>
  )
}

export { ModelCard }
