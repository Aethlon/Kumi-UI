import * as React from "react"
import {
  BrainIcon as Brain,
  ChevronDownIcon as CaretDown,
  CheckIcon as Check,
  XIcon as X,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { smartPanelVariants, type SmartPanelVariantProps } from "./smart-panel.variants"
import type { SmartPanelProps, SmartPanelState } from "./smart-panel.types"

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function SmartPanel({
  title,
  insight,
  points = [],
  confidence = 0.8,
  meta,
  state: stateProp,
  defaultState = "suggested",
  expanded: expandedProp,
  defaultExpanded = true,
  onExpandedChange,
  onApply,
  onDismiss,
  onUndo,
  applyLabel = "Apply suggestion",
  dismissLabel = "Dismiss",
  variant,
  size,
  className,
  children,
  ...props
}: SmartPanelProps & SmartPanelVariantProps) {
  const [internalState, setInternalState] = React.useState<SmartPanelState>(defaultState)
  const [internalExpanded, setInternalExpanded] = React.useState(defaultExpanded)
  const bodyId = React.useId()
  const state = stateProp ?? internalState
  const expanded = expandedProp ?? internalExpanded
  const pct = Math.round(clamp01(confidence) * 100)
  const barClass = pct >= 75 ? "bg-rx-emerald" : pct >= 50 ? "bg-brand" : "bg-rx-amber"

  function transition(next: SmartPanelState) {
    if (stateProp === undefined) setInternalState(next)
  }

  function toggleExpanded() {
    const next = !expanded
    if (expandedProp === undefined) setInternalExpanded(next)
    onExpandedChange?.(next)
  }

  return (
    <div
      data-slot="smart-panel"
      data-state={state}
      className={cn(smartPanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-rx-violet/12 text-rx-violet ring-1 ring-rx-violet/25"
        >
          <Brain size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <p className="min-w-0 truncate text-sm font-normal text-foreground">{title}</p>
            {meta ? (
              <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
                {meta}
              </span>
            ) : null}
          </div>
          <p className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
            AI insight
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-expanded={expanded}
          aria-controls={bodyId}
          aria-label={expanded ? "Collapse insight" : "Expand insight"}
          onClick={toggleExpanded}
          className="shrink-0 text-muted-foreground"
        >
          <CaretDown
            size={16}
            weight="light"
            aria-hidden
            className={cn(
              "transition-transform duration-200 ease-[var(--ease-snappy)]",
              !expanded && "-rotate-90",
            )}
          />
        </Button>
      </div>

      <div
        id={bodyId}
        data-slot="smart-panel-body"
        data-state={expanded ? "open" : "closed"}
        inert={!expanded}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          expanded ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex min-w-0 flex-col gap-3 pt-1">
            <p className="text-sm leading-relaxed font-normal text-muted-foreground">{insight}</p>
            {points.length > 0 ? (
              <ul className="s02-list-in flex flex-col gap-1.5">
              {points.map((point) => (
                <li key={point} className="flex min-w-0 items-start gap-2">
                  <Check
                    size={16}
                    weight="light"
                    aria-hidden
                    className="mt-0.5 shrink-0 text-rx-emerald"
                  />
                  <span className="min-w-0 text-sm font-normal text-foreground">{point}</span>
                </li>
              ))}
            </ul>
          ) : null}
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
                  barClass,
                )}
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="font-dotmatrix text-xs text-foreground tabular-nums">{pct}%</span>
            </div>
            {children}
          </div>
        </div>
      </div>

      {state === "suggested" ? (
        <div
          key="suggested"
          className="flex items-center gap-2 animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
        >
          <Button variant="secondary" size="sm" onClick={() => { transition("dismissed"); onDismiss?.() }} className="flex-1">
            {dismissLabel}
          </Button>
          <Button size="sm" onClick={() => { transition("applied"); onApply?.() }} className="flex-1">
            {applyLabel}
          </Button>
        </div>
      ) : (
        <div
          key={state}
          className="flex items-center gap-2.5 rounded-lg bg-muted/40 px-3 py-2 animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
        >
          {state === "applied" ? (
            <Check size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
          ) : (
            <X size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          )}
          <p aria-live="polite" className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
            {state === "applied" ? "Applied" : "Dismissed"} · {title}
          </p>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => { transition("suggested"); onUndo?.() }}
            className="shrink-0 text-muted-foreground"
          >
            Undo
          </Button>
        </div>
      )}
    </div>
  )
}

export { SmartPanel }
