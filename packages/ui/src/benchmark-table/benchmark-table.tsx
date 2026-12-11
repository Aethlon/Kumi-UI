import { ChartBarIcon as ChartBar } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { benchmarkTableVariants, type BenchmarkTableVariantProps } from "./benchmark-table.variants"
import type {
  BenchmarkTableProps,
  BenchmarkTableRunStatus,
} from "./benchmark-table.types"

const STATUS_LABEL: Record<BenchmarkTableRunStatus, string> = {
  passed: "Passed",
  failed: "Failed",
  running: "Running",
}

const STATUS_TONE: Record<BenchmarkTableRunStatus, string> = {
  passed: "text-rx-emerald",
  failed: "text-rx-rose",
  running: "text-brand",
}

function defaultFormat(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

function BenchmarkTable({
  className,
  variant = "default",
  size = "md",
  title = "Benchmark runs",
  runs = [],
  metrics,
  metricLabels,
  baselineRunId,
  formatValue,
  emptyLabel = "No benchmark runs",
  ...props
}: BenchmarkTableProps & BenchmarkTableVariantProps) {
  const format = formatValue ?? defaultFormat
  const columns = metrics ?? Object.keys(runs[0]?.metrics ?? {})

  return (
    <div
      data-slot="benchmark-table"
      className={cn(benchmarkTableVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <ChartBar size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {runs.length} RUNS
        </p>
      </div>

      {runs.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-center text-sm text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <div className="s02-overlay-in overflow-x-auto overscroll-contain rounded-lg border border-border/35">
          <table aria-label={title} className="w-full min-w-[420px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border/35 bg-muted/40">
                <th
                  scope="col"
                  className="px-3 py-2 font-dotmatrix text-xs font-normal text-muted-foreground uppercase"
                >
                  Run
                </th>
                {columns.map((metric) => (
                  <th
                    key={metric}
                    scope="col"
                    className="px-3 py-2 text-right font-dotmatrix text-xs font-normal text-muted-foreground uppercase"
                  >
                    {metricLabels?.[metric] ?? metric}
                  </th>
                ))}
                <th
                  scope="col"
                  className="px-3 py-2 text-right font-dotmatrix text-xs font-normal text-muted-foreground uppercase"
                >
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {runs.map((run) => {
                const isBaseline = baselineRunId !== undefined && run.id === baselineRunId
                const status = run.status ?? "passed"
                return (
                  <tr
                    key={run.id}
                    data-run={run.id}
                    data-status={status}
                    data-baseline={isBaseline || undefined}
                    className={cn(
                      "border-b border-border/35 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none last:border-b-0",
                      isBaseline && "bg-muted/60",
                    )}
                  >
                    <th scope="row" className="px-3 py-2 align-top">
                      <span className="flex flex-wrap items-center gap-1.5">
                        <span className="text-foreground">{run.label}</span>
                        {isBaseline ? (
                          <Badge variant="outline" className="font-dotmatrix text-xs text-muted-foreground">
                            BASELINE
                          </Badge>
                        ) : null}
                      </span>
                      {run.commit ? (
                        <span className="block font-dotmatrix text-xs text-muted-foreground">
                          {run.commit}
                        </span>
                      ) : null}
                    </th>
                    {columns.map((metric) => {
                      const metricValue = run.metrics[metric]
                      return (
                        <td
                          key={metric}
                          className="px-3 py-2 text-right font-dotmatrix text-xs whitespace-nowrap text-foreground tabular-nums"
                        >
                          {metricValue === undefined ? "—" : format(metricValue)}
                        </td>
                      )
                    })}
                    <td className="px-3 py-2 text-right align-top">
                      <Badge
                        key={status}
                        variant="outline"
                        className={cn("s02-overlay-in font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", STATUS_TONE[status])}
                      >
                        {STATUS_LABEL[status]}
                      </Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export { BenchmarkTable }
