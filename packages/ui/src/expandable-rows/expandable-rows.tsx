import * as React from "react"

import { ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { expandableRowsVariants, type ExpandableRowsVariantProps } from "./expandable-rows.variants"
import type { ExpandableRowsColumn, ExpandableRowsProps, ExpandableRowsRow } from "./expandable-rows.types"

function CellValue({ column, row }: { column: ExpandableRowsColumn; row: ExpandableRowsRow }) {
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

/* ExpandableRows: a chevron per row reveals a spanning sub-row below it. */
function ExpandableRows({
  className,
  variant,
  size,
  columns,
  rows,
  caption,
  label = "Expandable rows",
  expandedIds,
  defaultExpandedIds = [],
  onExpandedChange,
  renderExpanded,
  expandLabel,
  emptyMessage = "No rows to show.",
  ...props
}: ExpandableRowsProps & ExpandableRowsVariantProps) {
  const [internalIds, setInternalIds] = React.useState<readonly string[]>(defaultExpandedIds)
  const activeIds = expandedIds ?? internalIds
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const prefix = `expandable-rows-${baseId}`

  function toggle(row: ExpandableRowsRow) {
    const expanded = !activeIds.includes(row.id)
    const next = expanded ? [...activeIds, row.id] : activeIds.filter((id) => id !== row.id)
    if (expandedIds === undefined) setInternalIds(next)
    onExpandedChange?.(next, row, expanded)
  }

  return (
    <div data-slot="expandable-rows" className={cn(expandableRowsVariants({ variant, size }), className)} {...props}>
      <Table aria-label={caption ? undefined : label}>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <TableHeader>
          <TableRow>
            <TableHead className="w-10 pr-0">
              <span className="sr-only">Expand</span>
            </TableHead>
            {columns.map((column) => (
              <TableHead key={column.key} data-align={column.align} className={column.className}>
                {column.label}
              </TableHead>
            ))}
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
            rows.flatMap((row) => {
              const expanded = activeIds.includes(row.id)
              const panelId = `${prefix}-${row.id}`
              const name = String(row.name ?? row.id)
              const main = (
                <TableRow key={row.id} data-state={expanded ? "selected" : undefined}>
                  <TableCell className="w-10 pr-0">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      aria-label={expandLabel?.(row, expanded) ?? `${expanded ? "Collapse" : "Expand"} ${name}`}
                      onClick={() => toggle(row)}
                      className="inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
                    >
                      <ChevronRightIcon
                        aria-hidden
                        className={cn(
                          "size-4 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                          expanded && "rotate-90",
                        )}
                      />
                    </button>
                  </TableCell>
                  {columns.map((column) => (
                    <TableCell
                      key={column.key}
                      data-align={column.align}
                      className={cn(expanded ? "text-foreground" : undefined, column.className)}
                    >
                      <CellValue column={column} row={row} />
                    </TableCell>
                  ))}
                </TableRow>
              )
              if (!expanded) return [main]
              const sub = (
                <TableRow key={`${row.id}-expanded`} className="hover:bg-transparent">
                  <TableCell colSpan={columns.length + 1} className="bg-muted/25 whitespace-normal">
                    <div
                      id={panelId}
                      role="region"
                      aria-label={`Details for ${name}`}
                      className="px-2 py-1 text-sm font-normal text-muted-foreground"
                    >
                      {renderExpanded ? (
                        renderExpanded(row)
                      ) : (
                        <dl className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                          {columns.map((column) => (
                            <div key={column.key} className="flex items-baseline justify-between gap-4">
                              <dt className="font-dotmatrix text-[0.7rem] tracking-wide uppercase">{column.label}</dt>
                              <dd className="font-normal text-foreground">
                                <CellValue column={column} row={row} />
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              )
              return [main, sub]
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { ExpandableRows }
