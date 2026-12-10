import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { detailRowsVariants, type DetailRowsVariantProps } from "./detail-rows.variants"
import type { DetailRowsColumn, DetailRowsProps, DetailRowsRow } from "./detail-rows.types"

function CellValue({ column, row }: { column: DetailRowsColumn; row: DetailRowsRow }) {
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

/* DetailRows: click a row (or its Details button) and its detail renders
   in the panel below the table. */
function DetailRows({
  className,
  variant,
  size,
  columns,
  rows,
  caption,
  label = "Detail rows",
  selectedId,
  defaultSelectedId = null,
  onRowSelect,
  renderDetail,
  detailTitle,
  emptyMessage = "No rows to show.",
  ...props
}: DetailRowsProps & DetailRowsVariantProps) {
  const [internalId, setInternalId] = React.useState<string | null>(defaultSelectedId)
  const activeId = selectedId !== undefined ? selectedId : internalId
  const activeRow = rows.find((row) => row.id === activeId) ?? null

  function select(row: DetailRowsRow) {
    if (selectedId === undefined) setInternalId(row.id)
    onRowSelect?.(row, row.id)
  }

  const title = activeRow ? (detailTitle?.(activeRow) ?? String(activeRow.name ?? activeRow.id)) : null

  return (
    <div data-slot="detail-rows" className={cn(detailRowsVariants({ variant, size }), className)} {...props}>
      <Table aria-label={caption ? undefined : label}>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key} data-align={column.align} className={column.className}>
                {column.label}
              </TableHead>
            ))}
            <TableHead data-align="right">Detail</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length + 1} className="py-6 text-center text-muted-foreground">
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => {
              const isActive = row.id === activeId
              return (
                <TableRow
                  key={row.id}
                  data-state={isActive ? "selected" : undefined}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => select(row)}
                  className="cursor-pointer"
                >
                  {columns.map((column) => (
                    <TableCell
                      key={column.key}
                      data-align={column.align}
                      className={cn(isActive ? "text-foreground" : undefined, column.className)}
                    >
                      <CellValue column={column} row={row} />
                    </TableCell>
                  ))}
                  <TableCell data-align="right">
                    <button
                      type="button"
                      aria-label={`Show details for ${String(row.name ?? row.id)}`}
                      aria-pressed={isActive}
                      onClick={(event) => {
                        event.stopPropagation()
                        select(row)
                      }}
                      className="inline-flex h-7 items-center rounded-lg px-2 text-xs font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
                    >
                      Details
                    </button>
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>

      <section
        data-slot="detail-rows-detail"
        aria-live="polite"
        aria-label={title ? `Detail for ${title}` : "Row detail"}
        className="border-t border-border/35 bg-muted/25 px-4 py-3.5"
      >
        {activeRow ? (
          <>
            <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            <div className="mt-2 text-sm font-normal text-muted-foreground">
              {renderDetail ? (
                renderDetail(activeRow)
              ) : (
                <dl className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                  {columns.map((column) => (
                    <div key={column.key} className="flex items-baseline justify-between gap-4">
                      <dt className="font-dotmatrix text-[0.7rem] tracking-wide uppercase">{column.label}</dt>
                      <dd className="font-normal text-foreground">
                        <CellValue column={column} row={activeRow} />
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </>
        ) : (
          <p className="text-sm font-normal text-muted-foreground">Select a row to see its detail.</p>
        )}
      </section>
    </div>
  )
}

export { DetailRows }
