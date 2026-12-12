import { cn } from "@kumi/utils"

import {
  statusMatrixCellVariants,
  statusMatrixLegendDotVariants,
  statusMatrixVariants,
  type StatusMatrixVariantProps,
} from "./status-matrix.variants"
import type { StatusCellState, StatusMatrixProps, StatusMatrixRow } from "./status-matrix.types"

const CELL_LABEL: Record<StatusCellState, string> = {
  ok: "operational",
  degraded: "degraded",
  down: "down",
  nodata: "no data",
}

const LEGEND: { tone: StatusCellState; label: string }[] = [
  { tone: "ok", label: "Operational" },
  { tone: "degraded", label: "Degraded" },
  { tone: "down", label: "Outage" },
  { tone: "nodata", label: "No data" },
]

function StatusMatrixRowView({ row }: { row: StatusMatrixRow }) {
  return (
    <div data-slot-row={row.id} className="flex items-center gap-3">
      <span className="w-28 shrink-0 truncate font-normal text-foreground">{row.name}</span>
      <div className="flex flex-1 gap-[3px]">
        {row.cells.map((state, index) => (
          <span
            key={index}
            data-state={state}
            title={`${row.name} · period ${index + 1} · ${CELL_LABEL[state] ?? state}`}
            className={statusMatrixCellVariants({ tone: state })}
          />
        ))}
      </div>
      <span className="w-14 shrink-0 text-right font-dotmatrix text-xs tabular-nums text-muted-foreground">
        {row.uptime}
      </span>
    </div>
  )
}

function StatusMatrix({
  rows,
  title,
  showLegend = true,
  className,
  variant,
  size,
  ...props
}: StatusMatrixProps & StatusMatrixVariantProps) {
  const safeRows = rows ?? []

  if (!safeRows.length) {
    return (
      <div
        data-slot="status-matrix"
        role="img"
        aria-label={title ? `${title}: no services` : "Status matrix: no services"}
        className={cn(statusMatrixVariants({ variant, size }), className)}
        {...props}
      >
        {title ? <p className="font-normal text-foreground">{title}</p> : null}
        <p className="text-sm font-normal text-muted-foreground">No services to show</p>
      </div>
    )
  }

  const periodCount = safeRows[0]?.cells.length ?? 0
  const summary = `${title ?? "Service status"}: ${safeRows
    .map((row) => `${row.name} ${row.uptime} uptime`)
    .join(", ")}`

  return (
    <div
      data-slot="status-matrix"
      role="img"
      aria-label={summary}
      className={cn(statusMatrixVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-4">
        {title ? (
          <p className="min-w-0 truncate font-normal text-foreground">{title}</p>
        ) : (
          <span aria-hidden />
        )}
        <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          Last {periodCount} periods
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        {safeRows.map((row) => (
          <StatusMatrixRowView key={row.id} row={row} />
        ))}
      </div>

      {showLegend ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {LEGEND.map((item) => (
            <span
              key={item.tone}
              className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground"
            >
              <span aria-hidden className={statusMatrixLegendDotVariants({ tone: item.tone })} />
              {item.label}
            </span>
          ))}
        </div>
      ) : null}

      <ul className="sr-only">
        {safeRows.map((row) => (
          <li key={row.id}>
            {row.name}: {row.uptime} uptime over the last {row.cells.length} periods
          </li>
        ))}
      </ul>
    </div>
  )
}

export { StatusMatrix }
