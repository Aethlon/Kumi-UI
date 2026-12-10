"use client"

import * as React from "react"
import { Info } from "@phosphor-icons/react"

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
import { cohortTableVariants, type CohortTableVariantProps } from "./cohort-table.variants"
import type { CohortCellSelection, CohortTableProps } from "./cohort-table.types"

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

/*
 * Cohort table - retention percents per cohort and period. Cell shading is
 * an opacity step of the brand token (`color-mix` alpha from the value), and
 * the number itself is always printed, so retention reads in text even
 * without colour. Unobserved cells are dashes. The shared Table primitive
 * owns horizontal scrolling at narrow widths.
 */
function CohortTable({
  className,
  variant,
  size,
  rows,
  periods,
  label = "Retention by cohort",
  formatValue = (v) => `${v}%`,
  onCellSelect,
  ...props
}: CohortTableProps & CohortTableVariantProps) {
  const columnCount = Math.max(0, ...rows.map((row) => row.values.length), periods?.length ?? 0)
  const periodLabels = Array.from({ length: columnCount }, (_, index) =>
    periods?.[index] ?? `Period ${index}`,
  )

  const [selected, setSelected] = React.useState<CohortCellSelection | null>(null)

  const cellBackground = (value: number | null) =>
    value === null
      ? undefined
      : `color-mix(in srgb, var(--brand) ${clamp(Math.round(value), 0, 100)}%, transparent)`

  return (
    <div
      data-slot="cohort-table"
      className={cn(cohortTableVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {rows.length} cohorts
        </span>
      </div>

      {rows.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">
          No cohort data yet.
        </p>
      ) : (
        <>
          <Table>
            <TableCaption className="sr-only">
              {`${label}. Retention percent by cohort and period. Dash means not yet observed.`}
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Cohort</TableHead>
                <TableHead scope="col" data-align="right" className="text-right">
                  Size
                </TableHead>
                {periodLabels.map((period) => (
                  <TableHead key={period} scope="col" className="text-center">
                    {period}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  <TableHead scope="row" className="text-foreground normal-case tracking-normal">
                    {row.label}
                  </TableHead>
                  <TableCell className="text-right font-dotmatrix tabular-nums">
                    {row.size.toLocaleString("en-US")}
                  </TableCell>
                  {periodLabels.map((period, periodIndex) => {
                    const value = row.values[periodIndex] ?? null
                    const isSelected =
                      selected?.rowId === row.id && selected.periodIndex === periodIndex
                    return (
                      <TableCell key={period} className="p-1">
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          aria-label={`${row.label} cohort, ${period}, ${
                            value === null ? "not yet observed" : `${formatValue(value)} retained`
                          }`}
                          onClick={() => {
                            const selection: CohortCellSelection = {
                              rowId: row.id,
                              rowLabel: row.label,
                              periodIndex,
                              periodLabel: period,
                              value,
                            }
                            setSelected(selection)
                            onCellSelect?.(selection)
                          }}
                          className={cn(
                            "block w-full min-w-14 rounded-md px-2 py-1.5 text-center font-dotmatrix text-xs tabular-nums transition-[box-shadow,background-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none outline-none hover:ring-2 hover:ring-brand/50 focus-visible:ring-3 focus-visible:ring-ring/50",
                            value === null
                              ? "bg-muted/40 text-muted-foreground"
                              : value >= 60
                                ? "text-brand-foreground"
                                : "text-foreground",
                            isSelected && "ring-2 ring-brand/80",
                          )}
                          style={{ backgroundColor: cellBackground(value) }}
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
            <span className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
              <Info size={14} weight="light" aria-hidden />
              Less retained
            </span>
            <span aria-hidden className="flex overflow-hidden rounded-md ring-1 ring-border/35">
              {[8, 30, 55, 80, 100].map((alpha) => (
                <span
                  key={alpha}
                  className="h-3 w-8"
                  style={{
                    backgroundColor: `color-mix(in srgb, var(--brand) ${alpha}%, transparent)`,
                  }}
                />
              ))}
            </span>
            <span className="text-xs font-normal text-muted-foreground">More retained</span>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              0% - 100%
            </span>
          </div>

          {selected ? (
            <p
              className="rounded-lg border border-border/35 bg-muted/30 px-3 py-2 text-xs font-normal text-foreground"
              role="status"
            >
              {selected.rowLabel} cohort, {selected.periodLabel}:{" "}
              {selected.value === null ? (
                "not yet observed"
              ) : (
                <>
                  <span className="font-dotmatrix tabular-nums">{formatValue(selected.value)}</span>{" "}
                  retained
                </>
              )}
              .
            </p>
          ) : null}
        </>
      )}
    </div>
  )
}

export { CohortTable }
