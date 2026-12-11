"use client"

import * as React from "react"
import { CheckIcon as Check, MinusIcon as Minus, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { comparisonTableVariants, type ComparisonTableVariantProps } from "./comparison-table.variants"
import type {
  ComparisonCellSelection,
  ComparisonTableProps,
  ComparisonValue,
} from "./comparison-table.types"

function valueText(value: ComparisonValue) {
  if (value === true) return "Included"
  if (value === false) return "Not included"
  if (value === null) return "Not applicable"
  return `${value}`
}

/*
 * Comparison table - features as rows, options as columns. Booleans render
 * as check/cross/dash glyphs with screen-reader words beside them (never
 * icon-only meaning), the highlighted column is badged and tinted, and
 * consecutive rows sharing a `group` get a spanning group header. Built on
 * the shared Table primitives for internal horizontal scrolling.
 */
function ComparisonTable({
  className,
  variant,
  size,
  columns,
  rows,
  featureHeader = "Feature",
  label = "Comparison",
  onCellSelect,
  ...props
}: ComparisonTableProps & ComparisonTableVariantProps) {
  const [selected, setSelected] = React.useState<ComparisonCellSelection | null>(null)
  const totalColumns = columns.length + 1

  const renderRows: ({ kind: "group"; group: string } | { kind: "row"; rowIndex: number })[] = []
  rows.forEach((row, rowIndex) => {
    const previous = rows[rowIndex - 1]
    if (row.group && row.group !== previous?.group) {
      renderRows.push({ kind: "group", group: row.group })
    }
    renderRows.push({ kind: "row", rowIndex })
  })

  const renderValue = (value: ComparisonValue) => {
    if (value === true) {
      return (
        <span className="inline-flex items-center justify-center" role="img" aria-label="Included">
          <Check size={16} weight="light" className="text-rx-emerald" aria-hidden />
        </span>
      )
    }
    if (value === false) {
      return (
        <span className="inline-flex items-center justify-center" role="img" aria-label="Not included">
          <X size={16} weight="light" className="text-muted-foreground/60" aria-hidden />
        </span>
      )
    }
    if (value === null) {
      return (
        <span className="inline-flex items-center justify-center" role="img" aria-label="Not applicable">
          <Minus size={16} weight="light" className="text-muted-foreground/60" aria-hidden />
        </span>
      )
    }
    const numeric = typeof value === "number"
    return (
      <span
        className={cn(
          "text-foreground",
          numeric ? "font-dotmatrix text-xs tabular-nums" : "text-sm font-normal",
        )}
      >
        {value}
      </span>
    )
  }

  return (
    <div
      data-slot="comparison-table"
      className={cn(comparisonTableVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {rows.length} features / {columns.length} plans
        </span>
      </div>

      {rows.length === 0 || columns.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No comparison data yet.</p>
      ) : (
        <>
          <Table>
            <TableCaption className="sr-only">
              {`${label}. Comparing ${columns.map((column) => column.label).join(", ")} across ${rows.length} features. Checks mean included, crosses not included, dashes not applicable.`}
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">{featureHeader}</TableHead>
                {columns.map((column) => (
                  <TableHead
                    key={column.id}
                    scope="col"
                    className={cn(
                      "text-center",
                      column.highlight && "bg-brand/10 text-foreground",
                    )}
                  >
                    <span className="block text-sm font-normal">{column.label}</span>
                    {column.sublabel ? (
                      <span className="mt-0.5 block font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                        {column.sublabel}
                      </span>
                    ) : null}
                    {column.highlight ? (
                      <Badge className="mt-1.5 h-4 rounded-full px-1.5 py-0">
                        <span className="text-micro leading-none">Recommended</span>
                      </Badge>
                    ) : null}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {renderRows.map((entry, entryIndex) => {
                if (entry.kind === "group") {
                  return (
                    <TableRow key={`group-${entry.group}-${entryIndex}`} className="bg-muted/40 hover:bg-muted/40">
                      <TableCell colSpan={totalColumns} className="py-2">
                        <span className="text-xs font-normal tracking-wide text-muted-foreground uppercase">
                          {entry.group}
                        </span>
                      </TableCell>
                    </TableRow>
                  )
                }
                const row = rows[entry.rowIndex]
                return (
                  <TableRow
                    key={row.id}
                    className="s02-overlay-in motion-reduce:animate-none"
                    style={{ animationDelay: `${Math.min(entryIndex * 24, 264)}ms` }}
                  >
                    <TableHead scope="row" className="text-foreground normal-case tracking-normal whitespace-normal">
                      {row.label}
                    </TableHead>
                    {columns.map((column, columnIndex) => {
                      const value = row.values[columnIndex] ?? null
                      const isSelected =
                        selected?.rowLabel === row.label && selected.columnId === column.id
                      return (
                        <TableCell
                          key={column.id}
                          className={cn(
                            "text-center",
                            column.highlight && "bg-brand/10",
                          )}
                        >
                          <button
                            type="button"
                            data-selected={isSelected || undefined}
                            aria-pressed={isSelected}
                            aria-label={`${row.label}, ${column.label}: ${valueText(value)}`}
                            onClick={() => {
                              const selection: ComparisonCellSelection = {
                                rowLabel: row.label,
                                columnId: column.id,
                                columnLabel: column.label,
                                value,
                              }
                              setSelected(selection)
                              onCellSelect?.(selection)
                            }}
                            className={cn(
                              "inline-flex min-h-11 min-w-16 items-center justify-center rounded-md px-2 py-1.5 outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98]",
                              isSelected && "bg-brand/15 ring-2 ring-brand/60",
                            )}
                          >
                            {renderValue(value)}
                          </button>
                        </TableCell>
                      )
                    })}
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>

          <div
            data-slot="comparison-table-status-reveal"
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              selected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              {selected ? (
                <p
                  className="rounded-lg border border-border/35 bg-muted/30 px-3 py-2 text-xs font-normal text-foreground"
                  role="status"
                >
                  {selected.rowLabel} on {selected.columnLabel}:{" "}
                  <span className="font-dotmatrix tabular-nums">{valueText(selected.value)}</span>.
                </p>
              ) : null}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export { ComparisonTable }
