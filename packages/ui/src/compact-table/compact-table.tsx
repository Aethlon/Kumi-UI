import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { compactTableVariants, type CompactTableVariantProps } from "./compact-table.variants"
import type { CompactTableColumn, CompactTableProps, CompactTableRow } from "./compact-table.types"

function statusDotClass(content: unknown) {
  const text = String(content).toLowerCase()
  if (/(live|online|active|pass|healthy|ready|done)/.test(text)) return "bg-rx-emerald"
  if (/(pause|pending|warn|queue|degrad)/.test(text)) return "bg-rx-amber"
  if (/(fail|error|down|critical|offline)/.test(text)) return "bg-rx-rose"
  return "bg-brand"
}

function CellValue({ column, row }: { column: CompactTableColumn; row: CompactTableRow }) {
  if (column.render) return <>{column.render(row)}</>
  const value = row[column.key]
  const content = column.format ? column.format(value, row) : (value ?? "-")
  if (column.kind === "status") {
    return (
      <Badge variant="outline" className="font-dotmatrix">
        <span aria-hidden className={cn("size-1.5 rounded-full", statusDotClass(content))} />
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

function pad(value: number) {
  return String(value).padStart(2, "0")
}

/* CompactTable: the dense preset on its own — tight rows, no switch. */
function CompactTable({
  className,
  variant,
  size,
  columns,
  rows,
  caption,
  label = "Compact table",
  showCount = true,
  emptyMessage = "No rows to show.",
  ...props
}: CompactTableProps & CompactTableVariantProps) {
  return (
    <div data-slot="compact-table" data-density="compact" className={cn(compactTableVariants({ variant, size }), className)} {...props}>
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
              <TableCell colSpan={columns.length} className="py-4 text-center text-muted-foreground">
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row, rowIndex) => (
              <TableRow
                key={row.id}
                className="s02-overlay-in motion-reduce:animate-none"
                style={{ animationDelay: `${Math.min(rowIndex * 30, 270)}ms` }}
              >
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
      {showCount ? (
        <p
          key={rows.length}
          className="s02-pop-in border-t border-border/35 px-4 py-2 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase motion-reduce:animate-none"
        >
          {pad(rows.length)} rows
        </p>
      ) : null}
    </div>
  )
}

export { CompactTable }
