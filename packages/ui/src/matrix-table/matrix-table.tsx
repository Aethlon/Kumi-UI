"use client"

import * as React from "react"

import { cn } from "@kumi/utils"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { matrixTableVariants, type MatrixTableVariantProps } from "./matrix-table.variants"
import type { MatrixCellSelection, MatrixTableProps } from "./matrix-table.types"

function extent(values: (number | null)[]) {
  const numbers = values.filter((value): value is number => value !== null && Number.isFinite(value))
  if (numbers.length === 0) return { min: 0, max: 1 }
  return { min: Math.min(...numbers), max: Math.max(...numbers) }
}

/*
 * Matrix table - a heatmap grid on the shared Table primitives. Shading is
 * a brand-token opacity scaled between the grid (or row) min and max; the
 * value is always printed in the cell and in the legend range. Hovering or
 * focusing a cell highlights its row and column headers. Horizontal
 * scrolling at narrow widths comes from the Table container.
 */
function MatrixTable({
  className,
  variant,
  size,
  rowLabels,
  columnLabels,
  values,
  label = "Matrix",
  cornerLabel = "",
  formatValue = (v) => v.toLocaleString("en-US"),
  normalize = "global",
  onCellSelect,
  ...props
}: MatrixTableProps & MatrixTableVariantProps) {
  const [selected, setSelected] = React.useState<MatrixCellSelection | null>(null)
  const [active, setActive] = React.useState<{ row: number; column: number } | null>(null)

  const global = extent(values.flat())
  const rowExtents = values.map((row) => extent(row))

  const alphaFor = (value: number, rowIndex: number) => {
    const { min, max } = normalize === "row" ? rowExtents[rowIndex] : global
    if (max === min) return 55
    return Math.round(8 + ((value - min) / (max - min)) * 84)
  }

  const legendMin = normalize === "row" ? "row min" : formatValue(global.min)
  const legendMax = normalize === "row" ? "row max" : formatValue(global.max)

  return (
    <div
      data-slot="matrix-table"
      className={cn(matrixTableVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {normalize === "row" ? "Scaled per row" : `${formatValue(global.min)} - ${formatValue(global.max)}`}
        </span>
      </div>

      {rowLabels.length === 0 || columnLabels.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No matrix data yet.</p>
      ) : (
        <>
          <Table>
            <TableCaption className="sr-only">
              {`${label}. Heatmap matrix, rows ${rowLabels.join(", ")}, columns ${columnLabels.join(", ")}. Shading is redundant with the printed values.`}
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col" className="text-muted-foreground">
                  {cornerLabel}
                </TableHead>
                {columnLabels.map((columnLabel, columnIndex) => (
                  <TableHead
                    key={columnLabel}
                    scope="col"
                    className={cn(
                      "text-center transition-colors duration-150 ease-[var(--ease-snappy)]",
                      active?.column === columnIndex && "bg-accent text-foreground",
                    )}
                  >
                    {columnLabel}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rowLabels.map((rowLabel, rowIndex) => (
                <TableRow key={rowLabel}>
                  <TableHead
                    scope="row"
                    className={cn(
                      "text-foreground normal-case tracking-normal transition-colors duration-150 ease-[var(--ease-snappy)]",
                      active?.row === rowIndex && "bg-accent/60",
                    )}
                  >
                    {rowLabel}
                  </TableHead>
                  {columnLabels.map((columnLabel, columnIndex) => {
                    const value = values[rowIndex]?.[columnIndex] ?? null
                    const alpha = value === null ? 0 : alphaFor(value, rowIndex)
                    const isSelected =
                      selected?.rowIndex === rowIndex && selected.columnIndex === columnIndex
                    return (
                      <TableCell key={columnLabel} className="p-1">
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          aria-label={`${rowLabel}, ${columnLabel}, ${
                            value === null ? "no data" : formatValue(value)
                          }`}
                          onMouseEnter={() => setActive({ row: rowIndex, column: columnIndex })}
                          onMouseLeave={() => setActive(null)}
                          onFocus={() => setActive({ row: rowIndex, column: columnIndex })}
                          onBlur={() => setActive(null)}
                          onClick={() => {
                            const selection: MatrixCellSelection = {
                              rowIndex,
                              rowLabel,
                              columnIndex,
                              columnLabel,
                              value,
                            }
                            setSelected(selection)
                            onCellSelect?.(selection)
                          }}
                          className={cn(
                            "block min-h-11 w-full min-w-14 rounded-md px-2 py-2 text-center font-dotmatrix text-xs tabular-nums transition-[box-shadow,background-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none outline-none hover:ring-2 hover:ring-brand/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96]",
                            value === null
                              ? "bg-muted/40 text-muted-foreground"
                              : alpha >= 55
                                ? "text-brand-foreground"
                                : "text-foreground",
                            isSelected && "ring-2 ring-brand/80",
                          )}
                          style={
                            value === null
                              ? undefined
                              : {
                                  backgroundColor: `color-mix(in srgb, var(--brand) ${alpha}%, transparent)`,
                                }
                          }
                        >
                          {value === null ? "-" : formatValue(value)}
                        </button>
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {legendMin}
            </span>
            <span aria-hidden className="flex flex-1 overflow-hidden rounded-md ring-1 ring-border/35">
              {[10, 32, 55, 78, 95].map((alpha) => (
                <span
                  key={alpha}
                  className="h-3 flex-1"
                  style={{
                    backgroundColor: `color-mix(in srgb, var(--brand) ${alpha}%, transparent)`,
                  }}
                />
              ))}
            </span>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {legendMax}
            </span>
          </div>

          <div
            className="grid transition-[grid-template-rows] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ gridTemplateRows: selected ? "1fr" : "0fr" }}
          >
            <div className="overflow-hidden">
              {selected ? (
                <p
                  className="rounded-lg border border-border/35 bg-muted/30 px-3 py-2 text-xs font-normal text-foreground"
                  role="status"
                >
                  {selected.rowLabel} / {selected.columnLabel}:{" "}
                  {selected.value === null ? (
                    "no data"
                  ) : (
                    <span className="font-dotmatrix tabular-nums">{formatValue(selected.value)}</span>
                  )}
                  .
                </p>
              ) : null}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export { MatrixTable }
