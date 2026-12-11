import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { reportTableVariants, type ReportTableVariantProps } from "./report-table.variants"
import type { ReportTableColumn, ReportTableProps, ReportTableRow } from "./report-table.types"

function statusDot(content: React.ReactNode) {
  const word = String(content ?? "").toLowerCase()
  if (/(live|pass|ok|done|healthy|complete)/.test(word)) return "bg-rx-emerald"
  if (/(paused|warn|pending|flaky|degraded)/.test(word)) return "bg-rx-amber"
  if (/(fail|error|down|breach|critical)/.test(word)) return "bg-rx-rose"
  return "bg-muted-foreground"
}

function CellValue({ column, row }: { column: ReportTableColumn; row: ReportTableRow }) {
  if (column.render) return <>{column.render(row)}</>
  const value = row[column.key]
  const content = column.format ? column.format(value, row) : (value ?? "-")
  if (column.kind === "status") {
    return (
      <Badge
        variant="outline"
        className="gap-1.5 font-dotmatrix transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
      >
        <span aria-hidden data-status-dot className={cn("size-1.5 shrink-0 rounded-full", statusDot(content))} />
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

/* ReportTable: a titled report sheet — header, table, and footer. */
function ReportTable({
  className,
  variant,
  size,
  title,
  subtitle,
  generatedAt,
  columns,
  rows,
  caption,
  footer,
  summary,
  emptyMessage = "No rows in this report.",
  ...props
}: ReportTableProps & ReportTableVariantProps) {
  const headingId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const defaultFooter = generatedAt
    ? `Generated ${generatedAt} - ${pad(rows.length)} rows`
    : `${pad(rows.length)} rows`

  return (
    <div
      data-slot="report-table"
      data-row-count={rows.length}
      className={cn(reportTableVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-4 py-4">
        <div className="min-w-0">
          <h3 id={headingId} className="text-base font-semibold text-foreground">
            {title}
          </h3>
          {subtitle ? <p className="mt-0.5 text-sm font-normal text-muted-foreground">{subtitle}</p> : null}
        </div>
        {generatedAt ? (
          <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">{generatedAt}</p>
        ) : null}
      </div>

      {summary ? (
        <div data-slot="report-table-summary" className="border-t border-border/35 px-4 py-3 text-sm font-normal text-muted-foreground">
          {summary}
        </div>
      ) : null}

      <div className="border-t border-border/35">
        <Table aria-labelledby={headingId} aria-label={caption ? undefined : title}>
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

      <footer
        data-slot="report-table-footer"
        className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-border/35 px-4 py-3 text-sm font-normal text-muted-foreground"
      >
        {footer ?? <span className="font-dotmatrix text-[0.7rem] tracking-wide uppercase">{defaultFooter}</span>}
      </footer>
    </div>
  )
}

export { ReportTable }
