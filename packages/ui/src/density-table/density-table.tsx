import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { densityTableVariants, type DensityTableVariantProps } from "./density-table.variants"
import type { DensityTableColumn, DensityTableDensity, DensityTableProps, DensityTableRow } from "./density-table.types"

function CellValue({ column, row }: { column: DensityTableColumn; row: DensityTableRow }) {
  if (column.render) return <>{column.render(row)}</>
  const value = row[column.key]
  const content = column.format ? column.format(value, row) : (value ?? "-")
  if (column.kind === "status") {
    const word = typeof content === "string" || typeof content === "number" ? String(content) : ""
    const tone = /live|pass|online|ok|active/i.test(word)
      ? "bg-rx-emerald"
      : /fail|error|down|offline/i.test(word)
        ? "bg-rx-rose"
        : /paus|warn|pending|standby/i.test(word)
          ? "bg-rx-amber"
          : "bg-muted-foreground"
    return (
      <Badge variant="outline" className="gap-1.5 font-dotmatrix">
        <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", tone)} />
        {content}
      </Badge>
    )
  }
  return (
    <span
      className={cn(
        (column.kind === "mono" || column.kind === "number") && "font-dotmatrix text-foreground",
        column.kind === "number" && "tabular-nums",
      )}
    >
      {content}
    </span>
  )
}

const DENSITIES: DensityTableDensity[] = ["compact", "comfortable"]

/* DensityTable: a compact/comfortable switch drives cell padding. */
function DensityTable({
  className,
  variant,
  columns,
  rows,
  caption,
  label = "Density table",
  density,
  defaultDensity = "comfortable",
  onDensityChange,
  emptyMessage = "No rows to show.",
  ...props
}: DensityTableProps & Omit<DensityTableVariantProps, "density">) {
  const [internalDensity, setInternalDensity] = React.useState<DensityTableDensity>(defaultDensity)
  const activeDensity = density ?? internalDensity

  function update(next: DensityTableDensity) {
    if (density === undefined) setInternalDensity(next)
    onDensityChange?.(next)
  }

  return (
    <div
      data-slot="density-table"
      data-density={activeDensity}
      className={cn(densityTableVariants({ variant, density: activeDensity }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">Density</span>
        <div className="flex items-center gap-1" role="group" aria-label="Table density">
          {DENSITIES.map((value) => (
            <Button
              key={value}
              type="button"
              size="sm"
              variant={activeDensity === value ? "default" : "ghost"}
              aria-pressed={activeDensity === value}
              className="min-h-11 transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none"
              onClick={() => update(value)}
            >
              {value === "compact" ? "Compact" : "Comfortable"}
            </Button>
          ))}
        </div>
      </div>
      <div className="border-t border-border/35">
        <Table aria-label={caption ? undefined : label}>
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column.key} data-align={column.align} className={cn("text-micro", column.className)}>
                  {column.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="py-6 text-center text-muted-foreground">
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => (
                <TableRow key={row.id}>
                  {columns.map((column) => (
                    <TableCell key={column.key} data-align={column.align} className={column.className}>
                      <CellValue column={column} row={row} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export { DensityTable }
