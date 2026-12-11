"use client"

import { useMemo } from "react"

import { cn } from "@kumi/utils"

import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "../table/table"
import { summaryTableVariants, type SummaryTableVariantProps } from "./summary-table.variants"
import type { SummaryTableColumn, SummaryTableProps } from "./summary-table.types"

function formatValue(value: number, column: SummaryTableColumn, currency: string) {
  switch (column.format) {
    case "currency":
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value)
    case "percent":
      return `${value.toFixed(1)}%`
    case "number":
      return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value)
    default:
      return String(value)
  }
}

/**
 * SummaryTable — rows with a totals footer. The footer sums numeric cells
 * per column (averaging `percent` columns) unless explicit `totals` are
 * provided, which always win. Non-numeric footer cells render as a dash.
 */
function SummaryTable({
  className,
  variant,
  columns = [],
  rows = [],
  totals,
  totalLabel,
  currency = "USD",
  caption,
  labels,
  emptyMessage,
  ...props
}: SummaryTableProps & SummaryTableVariantProps) {
  const computedTotals = useMemo(() => {
    const out: Record<string, number> = {}
    for (const column of columns) {
      if (totals && column.key in totals) {
        out[column.key] = totals[column.key]
        continue
      }
      const numbers = rows
        .map((row) => row.values[column.key])
        .filter((value): value is number => typeof value === "number" && Number.isFinite(value))
      if (numbers.length === 0) continue
      const sum = numbers.reduce((total, value) => total + value, 0)
      out[column.key] = column.format === "percent" ? sum / numbers.length : sum
    }
    return out
    // totals is read through the same memo deps as rows/columns.
  }, [columns, rows, totals])

  const hasTotals = Object.keys(computedTotals).length > 0

  return (
    <div data-slot="summary-table" className={cn(summaryTableVariants({ variant }), className)} {...props}>
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key} data-align={column.align === "right" ? "right" : undefined} className={column.align === "center" ? "text-center" : undefined}>
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody className="s02-list-in">
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={Math.max(columns.length, 1)}>{emptyMessage ?? "No rows."}</TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow key={row.id}>
                {columns.map((column) => (
                  <TableCell
                    key={column.key}
                    data-align={column.align === "right" ? "right" : undefined}
                    className={cn(
                      column.align === "center" && "text-center",
                      typeof row.values[column.key] === "number" && "font-dotmatrix text-foreground",
                    )}
                  >
                    {typeof row.values[column.key] === "number"
                      ? formatValue(row.values[column.key] as number, column, currency)
                      : (row.values[column.key] ?? "\u2014")}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
        {rows.length > 0 && hasTotals ? (
          <TableFooter>
            <TableRow>
              {columns.map((column, index) => (
                <TableCell
                  key={column.key}
                  data-align={column.align === "right" ? "right" : undefined}
                  className={cn(
                    "font-dotmatrix text-foreground",
                    column.align === "center" && "text-center",
                    index === 0 && "font-normal",
                  )}
                >
                  {index === 0 ? (
                    (totalLabel ?? labels?.total ?? "Total")
                  ) : column.key in computedTotals ? (
                    <span
                      key={formatValue(computedTotals[column.key], column, currency)}
                      className="inline-block s02-overlay-in"
                    >
                      {formatValue(computedTotals[column.key], column, currency)}
                    </span>
                  ) : (
                    "\u2014"
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableFooter>
        ) : null}
      </Table>
    </div>
  )
}

export { SummaryTable }
