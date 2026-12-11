import * as React from "react"
import { SparkleIcon as Sparkle } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { smartViewVariants, type SmartViewVariantProps } from "./smart-view.variants"
import type { SmartViewHighlight, SmartViewProps, SmartViewTone } from "./smart-view.types"

const TONE_DOT: Record<SmartViewTone, string> = {
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  violet: "bg-rx-violet",
  brand: "bg-brand",
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function SmartView({
  title,
  summary,
  highlights,
  meta,
  confidence,
  selectedId: selectedProp,
  defaultSelectedId,
  onHighlightSelect,
  variant,
  className,
  children,
  ...props
}: SmartViewProps & SmartViewVariantProps) {
  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(
    defaultSelectedId,
  )
  const selectedId = selectedProp ?? internalSelected ?? highlights[0]?.id
  const pct = confidence === undefined ? undefined : Math.round(clamp01(confidence) * 100)

  function select(highlight: SmartViewHighlight) {
    if (selectedProp === undefined) setInternalSelected(highlight.id)
    onHighlightSelect?.(highlight)
  }

  return (
    <div
      data-slot="smart-view"
      className={cn(smartViewVariants({ variant }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-rx-emerald/12 text-rx-emerald ring-1 ring-rx-emerald/25"
        >
          <Sparkle size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            Smart summary
          </p>
        </div>
        {meta ? (
          <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            {meta}
          </span>
        ) : null}
      </div>

      <p className="text-sm leading-relaxed font-normal text-muted-foreground">{summary}</p>

      {highlights.length > 0 ? (
        <div className="grid min-w-0 gap-2 sm:grid-cols-2">
          {highlights.map((highlight) => {
            const selected = highlight.id === selectedId
            return (
              <button
                key={highlight.id}
                type="button"
                data-slot="smart-view-highlight"
                data-selected={selected || undefined}
                aria-pressed={selected}
                onClick={() => select(highlight)}
                className={cn(
                  "min-w-0 rounded-lg border px-3 py-2.5 text-left outline-none transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] pointer-coarse:min-h-11 active:scale-[0.99] focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:active:scale-100",
                  selected
                    ? "border-border bg-accent text-foreground"
                    : "border-border/35 bg-transparent text-foreground hover:bg-accent/60 active:bg-accent",
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      TONE_DOT[highlight.tone ?? "brand"],
                    )}
                  />
                  <span className="min-w-0 flex-1 truncate text-sm font-normal">
                    {highlight.title}
                    <span className="sr-only"> — {highlight.tone ?? "brand"}</span>
                  </span>
                </span>
                {selected && highlight.detail ? (
                  <span
                    key={highlight.id}
                    className="mt-1.5 block text-xs leading-relaxed font-normal text-muted-foreground animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
                  >
                    {highlight.detail}
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>
      ) : null}

      {pct !== undefined ? (
        <div className="flex items-center gap-3">
          <span className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            Confidence
          </span>
          <div
            role="progressbar"
            aria-label="Confidence"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"
          >
            <div
              className={cn(
                "h-full rounded-full transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                pct >= 75 ? "bg-rx-emerald" : pct >= 50 ? "bg-brand" : "bg-rx-amber",
              )}
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="font-dotmatrix text-xs text-foreground tabular-nums">{pct}%</span>
        </div>
      ) : null}
      {children}
    </div>
  )
}

export { SmartView }
