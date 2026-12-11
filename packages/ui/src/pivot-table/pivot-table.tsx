"use client"

import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { pivotTableVariants, type PivotTableVariantProps } from "./pivot-table.variants"
import type { PivotCellSelection, PivotTableProps } from "./pivot-table.types"

function sum(values: (number | null)[]) {
  return values.reduce<number>((total, value) => total + (value ?? 0), 0)
}

/*
 * Pivot table - grouped rows with computed row totals, per-group subtotal
 * rows and a grand-total footer, all derived from the cell values. Value
 * cells are buttons reporting group, row, column and value; nulls render as
 * dashes and never pollute totals. Scrolls horizontally via Table.
 */
function PivotTable({
  className,
  variant,
  size,
  groups,
  columns,
  rowHeader = "Segment",
  label = "Pivot",
  formatValue = (v) => v.toLocaleString("en-US"),
  onCellSelect,
  ...props
}: PivotTableProps & PivotTableVariantProps) {
  const [selected, setSelected] = React.useState<PivotCellSelection | null>(null)

  const grandTotals = columns.map((_, columnIndex) =>
    groups.reduce(
      (total, group) =>
        total + group.rows.reduce((sumRows, row) => sumRows + (row.values[columnIndex] ?? 0), 0),
      0,
    ),
  )
  const grandTotal = grandTotals.reduce((total, value) => total + value, 0)
  const rowCount = groups.reduce((total, group) => total + group.rows.length, 0)

  const renderCell = (
    groupLabel: string,
    rowLabel: string,
    columnIndex: number,
    value: number | null,
  ) => {
    const columnLabel = columns[columnIndex] ?? `Column ${columnIndex + 1}`
    const isSelected =
      selected?.groupLabel === groupLabel &&
      selected.rowLabel === rowLabel &&
      selected.columnIndex === columnIndex
    return (
      <TableCell key={`${rowLabel}-${columnIndex}`} className="p-1 text-right">
        <button
          type="button"
          aria-pressed={isSelected}
          aria-label={`${groupLabel}, ${rowLabel}, ${columnLabel}, ${
            value === null ? "no data" : formatValue(value)
          }`}
          onClick={() => {
            const selection: PivotCellSelection = {
              groupLabel,
              rowLabel,
              columnIndex,
              columnLabel,
              value,
            }
            setSelected(selection)
            onCellSelect?.(selection)
          }}
          className={cn(
            "block min-h-11 w-full min-w-16 rounded-md px-2 py-1.5 text-right font-dotmatrix text-xs tabular-nums transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none outline-none hover:bg-accent/70 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:active:scale-100",
            value === null ? "text-muted-foreground" : "text-foreground",
            isSelected && "bg-brand/15 ring-2 ring-brand/60",
          )}
        >
          {value === null ? "-" : formatValue(value)}
        </button>
      </TableCell>
    )
  }

  return (
    <div
      data-slot="pivot-table"
      className={cn(pivotTableVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {rowCount} {rowCount === 1 ? "row" : "rows"} / {groups.length}{" "}
          {groups.length === 1 ? "group" : "groups"}
        </span>
      </div>

      {groups.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No pivot data yet.</p>
      ) : (
        <>
          <Table>
            <TableCaption className="sr-only">
              {`${label}. Grouped rows by ${rowHeader}, columns ${columns.join(", ")}, with row totals, group subtotals and a grand total footer.`}
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">{rowHeader}</TableHead>
                {columns.map((column) => (
                  <TableHead key={column} scope="col" data-align="right" className="text-right">
                    {column}
                  </TableHead>
                ))}
                <TableHead scope="col" data-align="right" className="border-l border-border/35 text-right">
                  Total
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="s02-list-in">
              {groups.map((group) => {
                const groupValues = columns.map((_, columnIndex) =>
                  group.rows.reduce((total, row) => total + (row.values[columnIndex] ?? 0), 0),
                )
                return (
                  <React.Fragment key={group.label}>
                    <TableRow className="bg-muted/40 hover:bg-muted/40">
                      <TableCell colSpan={columns.length + 2} className="py-2">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-normal text-foreground">{group.label}</span>
                          <Badge variant="outline" className="h-4 rounded-full px-1.5 py-0">
                            <span className="font-dotmatrix text-[0.6rem] leading-none tabular-nums">
                              {formatValue(sum(groupValues))}
                            </span>
                          </Badge>
                        </span>
                      </TableCell>
                    </TableRow>
                    {group.rows.map((row) => (
                      <TableRow key={`${group.label}-${row.label}`}>
                        <TableHead scope="row" className="text-foreground normal-case tracking-normal">
                          {row.label}
                        </TableHead>
                        {columns.map((_, columnIndex) =>
                          renderCell(group.label, row.label, columnIndex, row.values[columnIndex] ?? null),
                        )}
                        <TableCell className="border-l border-border/35 text-right font-dotmatrix text-foreground tabular-nums">
                          {formatValue(sum(row.values))}
                        </TableCell>
                      </TableRow>
                    ))}
                  </React.Fragment>
                )
              })}
            </TableBody>
            <TableFooter>
              <TableRow className="hover:bg-transparent">
                <TableHead scope="row" className="text-foreground normal-case tracking-normal">
                  Grand total
                </TableHead>
                {grandTotals.map((total, columnIndex) => (
                  <TableCell
                    key={columns[columnIndex]}
                    className="text-right font-dotmatrix text-foreground tabular-nums"
                  >
                    {formatValue(total)}
                  </TableCell>
                ))}
                <TableCell className="border-l border-border/35 text-right font-dotmatrix text-foreground tabular-nums">
                  {formatValue(grandTotal)}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>

          {selected ? (
            <p
              key={`${selected.groupLabel}-${selected.rowLabel}-${selected.columnIndex}`}
              className="s02-pop-in rounded-lg border border-border/35 bg-muted/30 px-3 py-2 text-xs font-normal text-foreground"
              role="status"
            >
              {selected.groupLabel} / {selected.rowLabel} / {selected.columnLabel}:{" "}
              {selected.value === null ? (
                "no data"
              ) : (
                <span className="font-dotmatrix tabular-nums">{formatValue(selected.value)}</span>
              )}
              .
            </p>
          ) : null}
        </>
      )}
    </div>
  )
}

export { PivotTable }
