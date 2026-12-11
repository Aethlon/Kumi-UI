"use client"

import * as React from "react"
import { TimerIcon as Timer, TriangleAlertIcon as Warning } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { kanbanMetricsVariants, type KanbanMetricsVariantProps } from "./kanban-metrics.variants"
import type { KanbanColumnMetric, KanbanMetricsProps } from "./kanban-metrics.types"

type WipState = "none" | "within" | "near" | "over"

function wipState(column: KanbanColumnMetric, showWipLimit: boolean): WipState {
  if (!showWipLimit || column.wipLimit === undefined || column.wipLimit <= 0) return "none"
  if (column.count > column.wipLimit) return "over"
  if (column.count / column.wipLimit >= 0.8) return "near"
  return "within"
}

const WIP_LABEL: Record<Exclude<WipState, "none">, string> = {
  within: "Within limit",
  near: "Near limit",
  over: "Over limit",
}

function indicatorClass(state: WipState) {
  if (state === "over") return "[&_[data-slot=progress-indicator]]:bg-rx-rose"
  if (state === "near") return "[&_[data-slot=progress-indicator]]:bg-rx-amber"
  return "[&_[data-slot=progress-indicator]]:bg-brand"
}

/*
 * Kanban metrics - one card per board column with its card count, WIP meter
 * against the column limit, throughput and lead time. Over-limit columns
 * are flagged with a badge and icon in text, never colour alone. Cards sit
 * in an internal horizontal scroll row so the board keeps its shape at 390px.
 */
function KanbanMetrics({
  className,
  variant,
  size,
  columns,
  label = "Board metrics",
  showWipLimit = true,
  selectedId,
  onSelect,
  ...props
}: KanbanMetricsProps & KanbanMetricsVariantProps) {
  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(undefined)
  const activeId = selectedId ?? internalSelected
  const selected = columns.find((column) => column.id === activeId)

  const total = columns.reduce((sum, column) => sum + column.count, 0)
  const overCount = columns.filter((column) => wipState(column, showWipLimit) === "over").length
  const nearCount = columns.filter((column) => wipState(column, showWipLimit) === "near").length

  const summary =
    columns.length === 0
      ? `${label}. No columns.`
      : `${label}. ${total} cards across ${columns.length} columns.${
          overCount > 0 ? ` ${overCount} over WIP limit.` : ""
        }${nearCount > 0 ? ` ${nearCount} near WIP limit.` : ""}`

  return (
    <div
      data-slot="kanban-metrics"
      role="figure"
      aria-label={summary}
      className={cn(kanbanMetricsVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {total} cards
          </span>
          {overCount > 0 ? (
            <Badge variant="destructive" className="h-5 gap-1 rounded-full px-2 py-0">
              <Warning size={11} weight="light" aria-hidden />
              <span className="text-micro leading-none">
                {overCount} over WIP
              </span>
            </Badge>
          ) : nearCount > 0 ? (
            <Badge variant="outline" className="h-5 rounded-full px-2 py-0">
              <span className="text-micro leading-none">{nearCount} near WIP</span>
            </Badge>
          ) : null}
        </span>
      </div>

      {columns.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No columns yet.</p>
      ) : (
        <>
          <div className="s02-list-in flex min-w-0 gap-3 overflow-x-auto overscroll-x-contain pb-1">
            {columns.map((column, index) => {
              const state = wipState(column, showWipLimit)
              const isSelected = column.id === activeId
              const wipPct =
                column.wipLimit && column.wipLimit > 0
                  ? Math.min(100, Math.round((column.count / column.wipLimit) * 100))
                  : 0
              return (
                <article
                  key={column.id}
                  className={cn(
                    "flex w-44 shrink-0 flex-col gap-2 rounded-xl border border-border/35 bg-muted/30 p-3 transition-colors duration-150 ease-[var(--ease-snappy)]",
                    isSelected && "ring-2 ring-brand/60 ring-inset",
                  )}
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${column.label}, ${column.count} cards${
                      state !== "none" ? `, WIP ${column.count} of ${column.wipLimit}, ${WIP_LABEL[state].toLowerCase()}` : ""
                    }`}
                    onClick={() => {
                      setInternalSelected(column.id)
                      onSelect?.(column, index)
                    }}
                    className="flex min-h-11 min-w-0 items-center gap-2 rounded-md text-left transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
                  >
                    <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                      {column.label}
                    </span>
                    {state === "over" ? (
                      <Warning size={14} weight="light" className="shrink-0 text-rx-rose" aria-hidden />
                    ) : null}
                  </button>

                  <span className="flex items-baseline gap-2">
                    <span
                      key={column.count}
                      className="s02-pop-in inline-block font-dotmatrix text-2xl leading-none text-foreground tabular-nums motion-reduce:animate-none"
                    >
                      {column.count}
                    </span>
                    <span className="text-xs font-normal text-muted-foreground">cards</span>
                  </span>

                  {state !== "none" ? (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                          WIP {column.count}/{column.wipLimit}
                        </span>
                        <Badge
                          variant={state === "over" ? "destructive" : "outline"}
                          className="h-4 rounded-full px-1.5 py-0"
                        >
                          <span className="text-micro leading-none">
                            {WIP_LABEL[state]} {wipPct}%
                          </span>
                        </Badge>
                      </div>
                      <Progress
                        value={wipPct}
                        aria-label={`${column.label} WIP ${column.count} of ${column.wipLimit}`}
                        className={cn("gap-0", indicatorClass(state))}
                      />
                    </>
                  ) : null}

                  <div className="mt-auto grid gap-1 border-t border-border/35 pt-2">
                    {column.throughput !== undefined ? (
                      <span className="flex items-center justify-between text-xs font-normal text-muted-foreground">
                        Throughput
                        <span className="font-dotmatrix text-xs text-foreground tabular-nums">
                          {column.throughput}/wk
                        </span>
                      </span>
                    ) : null}
                    {column.leadTimeDays !== undefined ? (
                      <span className="flex items-center justify-between text-xs font-normal text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Timer size={12} weight="light" aria-hidden />
                          Lead time
                        </span>
                        <span className="font-dotmatrix text-xs text-foreground tabular-nums">
                          {column.leadTimeDays}d
                        </span>
                      </span>
                    ) : null}
                  </div>
                </article>
              )
            })}
          </div>

          {selected ? (
            <p
              key={selected.id}
              className="s02-pop-in rounded-lg border border-border/35 bg-muted/30 px-3 py-2 text-xs font-normal text-foreground motion-reduce:animate-none"
              role="status"
            >
              {selected.label}:{" "}
              <span className="font-dotmatrix tabular-nums">{selected.count} cards</span>
              {selected.wipLimit !== undefined && showWipLimit ? (
                <>
                  {" "}of a <span className="font-dotmatrix tabular-nums">{selected.wipLimit}</span> WIP limit (
                  {WIP_LABEL[wipState(selected, showWipLimit) as Exclude<WipState, "none">].toLowerCase()})
                </>
              ) : null}
              {selected.throughput !== undefined ? (
                <>
                  , throughput <span className="font-dotmatrix tabular-nums">{selected.throughput}/wk</span>
                </>
              ) : null}
              {selected.leadTimeDays !== undefined ? (
                <>
                  , lead time <span className="font-dotmatrix tabular-nums">{selected.leadTimeDays}d</span>
                </>
              ) : null}
              .
            </p>
          ) : (
            <p className="text-xs font-normal text-muted-foreground">
              Select a column to see its count, WIP state, throughput and lead time.
            </p>
          )}
        </>
      )}
    </div>
  )
}

export { KanbanMetrics }
