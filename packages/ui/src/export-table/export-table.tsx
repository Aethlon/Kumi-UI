import * as React from "react"

import { CheckIcon, CopyIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { exportTableVariants, type ExportTableVariantProps } from "./export-table.variants"
import type { ExportTableColumn, ExportTableProps, ExportTableRow } from "./export-table.types"

function CellValue({ column, row }: { column: ExportTableColumn; row: ExportTableRow }) {
  if (column.render) return <>{column.render(row)}</>
  const value = row[column.key]
  const content = column.format ? column.format(value, row) : (value ?? "-")
  if (column.kind === "status") {
    return (
      <Badge variant="outline" className="font-dotmatrix">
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

function csvCell(value: string | number) {
  const text = String(value)
  return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text
}

function buildCsv(columns: ExportTableColumn[], rows: ExportTableRow[]) {
  const header = columns.map((column) => csvCell(column.label)).join(",")
  const lines = rows.map((row) =>
    columns.map((column) => csvCell(column.csvValue ? column.csvValue(row) : (row[column.key] ?? ""))).join(","),
  )
  return [header, ...lines].join("\n")
}

function pad(value: number) {
  return String(value).padStart(2, "0")
}

/* ExportTable: previews the grid and copies its CSV payload to the clipboard. */
function ExportTable({
  className,
  variant,
  size,
  columns,
  rows,
  caption,
  label = "Export table",
  copyLabel = "Copy CSV",
  copiedLabel = "Copied",
  showPreview = true,
  onCopyCsv,
  emptyMessage = "No rows to export.",
  ...props
}: ExportTableProps & ExportTableVariantProps) {
  const [status, setStatus] = React.useState<string | null>(null)
  const csv = React.useMemo(() => buildCsv(columns, rows), [columns, rows])

  async function copyCsv() {
    onCopyCsv?.(csv, rows)
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable")
      }
      await navigator.clipboard.writeText(csv)
      setStatus(`CSV copied - ${pad(rows.length)} rows`)
    } catch {
      setStatus("Copy-ready CSV is shown below")
    }
  }

  return (
    <div data-slot="export-table" className={cn(exportTableVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <p aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {status ?? `${pad(rows.length)} rows`}
        </p>
        <Button type="button" size="sm" variant="outline" onClick={() => void copyCsv()} disabled={rows.length === 0}>
          {status && status.startsWith("CSV copied") ? (
            <CheckIcon aria-hidden data-icon="inline-start" />
          ) : (
            <CopyIcon aria-hidden data-icon="inline-start" />
          )}
          {status && status.startsWith("CSV copied") ? copiedLabel : copyLabel}
        </Button>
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
      {showPreview ? (
        <details data-slot="export-table-preview-wrap" className="border-t border-border/35">
          <summary className="cursor-pointer px-4 py-2.5 text-sm font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none">
            CSV payload
          </summary>
          <pre
            data-slot="export-table-preview"
            className="max-h-36 overflow-auto px-4 pb-3 font-dotmatrix text-xs whitespace-pre text-muted-foreground"
          >
            {csv}
          </pre>
        </details>
      ) : null}
    </div>
  )
}

export { ExportTable }
