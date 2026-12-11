import * as React from "react"

import { CheckIcon, ChevronRightIcon, CopyIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { exportTableVariants, type ExportTableVariantProps } from "./export-table.variants"
import type { ExportTableColumn, ExportTableProps, ExportTableRow } from "./export-table.types"

function statusDotClass(content: React.ReactNode) {
  const text =
    typeof content === "string" || typeof content === "number" ? String(content).toLowerCase() : ""
  if (/(live|online|complete|done|success|healthy|pass)/.test(text)) return "bg-rx-emerald"
  if (/(paus|pend|standby|warn|at-risk|risk|slow)/.test(text)) return "bg-rx-amber"
  if (/(fail|error|offline|down|critical|fault)/.test(text)) return "bg-rx-rose"
  return "bg-rx-sky"
}

function CellValue({ column, row }: { column: ExportTableColumn; row: ExportTableRow }) {
  if (column.render) return <>{column.render(row)}</>
  const value = row[column.key]
  const content = column.format ? column.format(value, row) : (value ?? "-")
  if (column.kind === "status") {
    return (
      <Badge variant="outline" className="font-dotmatrix">
        <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", statusDotClass(content))} />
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
  const [previewOpen, setPreviewOpen] = React.useState(false)
  const previewId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const csv = React.useMemo(() => buildCsv(columns, rows), [columns, rows])
  const copied = status !== null && status.startsWith("CSV copied")

  /* A data change invalidates the previous copy report. */
  React.useEffect(() => {
    setStatus(null)
  }, [csv])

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
        <p
          key={status ?? `${rows.length} rows`}
          aria-live="polite"
          className="s02-pop-in font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase motion-reduce:animate-none"
        >
          {status ?? `${pad(rows.length)} rows`}
        </p>
        <Button
          type="button"
          size="sm"
          variant="outline"
          aria-pressed={copied}
          onClick={() => void copyCsv()}
          disabled={rows.length === 0}
        >
          <span key={copied ? "check" : "copy"} className="s02-pop-in inline-flex motion-reduce:animate-none">
            {copied ? (
              <CheckIcon aria-hidden data-icon="inline-start" />
            ) : (
              <CopyIcon aria-hidden data-icon="inline-start" />
            )}
          </span>
          {copied ? copiedLabel : copyLabel}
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
          <TableBody className="s02-list-in">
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
        <div data-slot="export-table-preview-wrap" className="border-t border-border/35">
          <button
            type="button"
            aria-expanded={previewOpen}
            aria-controls={`export-table-preview-${previewId}`}
            onClick={() => setPreviewOpen((open) => !open)}
            className="flex min-h-11 w-full touch-manipulation items-center gap-1.5 px-4 py-2.5 text-left text-sm font-normal text-muted-foreground outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/40 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none"
          >
            <ChevronRightIcon
              aria-hidden
              className={cn(
                "size-4 shrink-0 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                previewOpen && "rotate-90",
              )}
            />
            CSV payload
          </button>
          <div
            id={`export-table-preview-${previewId}`}
            data-slot="export-table-preview-region"
            data-open={previewOpen || undefined}
            aria-hidden={!previewOpen || undefined}
            inert={!previewOpen || undefined}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              previewOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <pre
                data-slot="export-table-preview"
                className="max-h-36 overflow-auto overscroll-contain px-4 pb-3 font-dotmatrix text-xs whitespace-pre text-muted-foreground"
              >
                {csv}
              </pre>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { ExportTable }
