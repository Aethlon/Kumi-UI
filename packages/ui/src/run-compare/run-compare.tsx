import * as React from "react"
import {
  ArrowsLeftRightIcon as ArrowsLeftRight,
  TrendDownIcon as TrendDown,
  TrendUpIcon as TrendUp,
} from "@kumi/icons"

import { AgentMark, AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Checkbox } from "../checkbox/checkbox"
import { cn } from "@kumi/utils"
import { runCompareVariants, type RunCompareVariantProps } from "./run-compare.variants"
import type { RunCompareProps, RunCompareRow } from "./run-compare.types"

function formatCount(value: number) {
  return Math.max(0, Math.trunc(value)).toLocaleString("en-US")
}

function numericDelta(left: number, right: number, invert: boolean): { text: string; good: boolean } {
  const diff = right - left
  const sign = diff > 0 ? "+" : diff < 0 ? "-" : ""
  const text = `${sign}${formatCount(Math.abs(diff))}`
  return { text, good: invert ? diff < 0 : diff > 0 }
}

function derivedRows(props: RunCompareProps): RunCompareRow[] {
  const { left, right } = props
  const rows: RunCompareRow[] = []
  if (left.steps !== undefined && right.steps !== undefined) {
    rows.push({ label: "Steps", left: formatCount(left.steps), right: formatCount(right.steps), delta: numericDelta(left.steps, right.steps, false).text })
  }
  if (left.tokens !== undefined && right.tokens !== undefined) {
    rows.push({ label: "Tokens", left: formatCount(left.tokens), right: formatCount(right.tokens), delta: numericDelta(left.tokens, right.tokens, true).text, invert: true })
  }
  if (left.cost !== undefined && right.cost !== undefined) {
    rows.push({
      label: "Cost",
      left: `$${left.cost.toFixed(2)}`,
      right: `$${right.cost.toFixed(2)}`,
      delta: numericDelta(left.cost, right.cost, true).text,
      invert: true,
    })
  }
  if (left.durationSeconds !== undefined && right.durationSeconds !== undefined) {
    rows.push({
      label: "Duration",
      left: `${left.durationSeconds}s`,
      right: `${right.durationSeconds}s`,
      delta: numericDelta(left.durationSeconds, right.durationSeconds, true).text,
      invert: true,
    })
  }
  return rows
}

function RunCompare({
  left,
  right,
  rows,
  title = "Compare runs",
  subtitle,
  initialHighlightDiffs = true,
  onHighlightChange,
  className,
  variant,
  size,
  ...props
}: RunCompareProps & RunCompareVariantProps) {
  const [highlight, setHighlight] = React.useState(initialHighlightDiffs)
  const allRows = rows ?? derivedRows({ left, right })
  const diffCount = allRows.filter((row) => row.left !== row.right).length

  return (
    <section
      data-slot="run-compare"
      data-highlight={highlight}
      aria-label={title}
      className={cn(runCompareVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<ArrowsLeftRight size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <Badge variant="outline" className="font-dotmatrix text-[0.62rem] tabular-nums">
            {diffCount} DIFF{diffCount === 1 ? "" : "S"}
          </Badge>
        }
      />

      <div className="grid grid-cols-2 gap-2">
        {[left, right].map((side) => (
          <div
            key={side.id}
            className="flex min-w-0 items-center gap-2 rounded-lg border border-border/35 bg-muted/35 px-2.5 py-2"
          >
            <AgentMark name={side.label} size="sm" />
            <span className="min-w-0">
              <span className="block truncate text-xs font-normal text-foreground">{side.label}</span>
              <span className="block truncate font-dotmatrix text-[0.65rem] text-muted-foreground">{side.id}</span>
            </span>
          </div>
        ))}
      </div>

      <label className="flex min-h-11 cursor-pointer items-center gap-2 text-xs font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:text-foreground sm:min-h-7">
        <Checkbox
          checked={highlight}
          onCheckedChange={(next) => {
            const value = next === true
            setHighlight(value)
            onHighlightChange?.(value)
          }}
        />
        Highlight differences
      </label>

      {allRows.length > 0 ? (
        <ol className="flex min-w-0 flex-col">
          {allRows.map((row, index) => {
            const differs = row.left !== row.right
            const deltaText = row.delta ?? "—"
            const good = deltaText.startsWith("-") ? (row.invert ?? false) : deltaText.startsWith("+") ? !(row.invert ?? false) : false
            return (
              <li
                key={row.id ?? `${row.label}-${index}`}
                data-differs={differs}
                style={{ animationDelay: `${Math.min(index, 9) * 30}ms` }}
                className={cn(
                  "s02-reveal grid grid-cols-[minmax(4.5rem,1fr)_minmax(3rem,auto)_minmax(3rem,auto)_3.4rem] items-center gap-2 rounded-lg px-2 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:animate-none sm:grid-cols-[minmax(6rem,1.2fr)_1fr_1fr_4rem]",
                  highlight && differs && "bg-muted/60",
                )}
              >
                <span className="min-w-0 truncate text-xs font-normal text-muted-foreground">{row.label}</span>
                <span className="truncate text-right font-dotmatrix text-[0.72rem] text-foreground tabular-nums">
                  {row.left}
                </span>
                <span className="truncate text-right font-dotmatrix text-[0.72rem] text-foreground tabular-nums">
                  {row.right}
                </span>
                {highlight && differs ? (
                  <Badge
                    key={`${row.label}-${deltaText}`}
                    variant="outline"
                    className={cn(
                      "s02-pop-in justify-center gap-0.5 font-dotmatrix text-[0.6rem] tabular-nums motion-reduce:animate-none",
                      good ? "text-rx-emerald" : "text-rx-amber",
                    )}
                  >
                    {deltaText.startsWith("-") ? (
                      <TrendDown size={10} weight="light" aria-hidden />
                    ) : deltaText.startsWith("+") ? (
                      <TrendUp size={10} weight="light" aria-hidden />
                    ) : null}
                    {deltaText}
                  </Badge>
                ) : (
                  <span aria-hidden className="font-dotmatrix text-[0.65rem] text-muted-foreground/50">
                    —
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      ) : (
        <p className="s02-reveal rounded-lg bg-muted/40 px-3 py-2.5 text-sm font-normal text-muted-foreground motion-reduce:animate-none">
          No comparable metrics between these runs.
        </p>
      )}
    </section>
  )
}

export { RunCompare }
