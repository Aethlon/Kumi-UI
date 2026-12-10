import * as React from "react"

import { ChevronDownIcon, ChevronUpIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { sortableTableVariants, type SortableTableVariantProps } from "./sortable-table.variants"
import type {
  SortableTableColumn,
  SortableTableProps,
  SortableTableRow,
  SortableTableSortDirection,
} from "./sortable-table.types"

function CellValue({ column, row }: { column: SortableTableColumn; row: SortableTableRow }) {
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

function compareValues(a: SortableTableRow, b: SortableTableRow, key: string) {
  const left = a[key]
  const right = b[key]
  if (typeof left === "number" && typeof right === "number") return left - right
  return String(left ?? "").localeCompare(String(right ?? ""), undefined, { numeric: true })
}

/* SortableTable: header buttons toggle sort; aria-sort reports the state. */
function SortableTable({
  className,
  variant,
  size,
  columns,
  rows,
  caption,
  label = "Sortable table",
  sortKey,
  sortDirection,
  defaultSortKey = null,
  defaultSortDirection = "asc",
  onSortChange,
  emptyMessage = "No rows to show.",
  ...props
}: SortableTableProps & SortableTableVariantProps) {
  const [internalKey, setInternalKey] = React.useState<string | null>(defaultSortKey)
  const [internalDir, setInternalDir] = React.useState<SortableTableSortDirection>(defaultSortDirection)
  const activeKey = sortKey !== undefined ? sortKey : internalKey
  const activeDir = sortDirection ?? internalDir

  const sorted = React.useMemo(() => {
    if (!activeKey) return rows
    const copy = [...rows].sort((a, b) => compareValues(a, b, activeKey))
    return activeDir === "asc" ? copy : copy.reverse()
  }, [rows, activeKey, activeDir])

  function toggle(key: string) {
    const nextDir: SortableTableSortDirection =
      activeKey === key && activeDir === "asc" ? "desc" : "asc"
    if (sortKey === undefined) setInternalKey(key)
    if (sortDirection === undefined) setInternalDir(nextDir)
    onSortChange?.(key, nextDir)
  }

  return (
    <div data-slot="sortable-table" className={cn(sortableTableVariants({ variant, size }), className)} {...props}>
      <Table aria-label={caption ? undefined : label}>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <TableHeader>
          <TableRow>
            {columns.map((column) => {
              const sortedBy = activeKey === column.key
              const ariaSort: React.AriaAttributes["aria-sort"] = !column.sortable
                ? undefined
                : sortedBy
                  ? activeDir === "asc"
                    ? "ascending"
                    : "descending"
                  : "none"
              return (
                <TableHead key={column.key} data-align={column.align} aria-sort={ariaSort} className={cn("text-micro", column.className)}>
                  {column.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggle(column.key)}
                      aria-label={`Sort by ${column.label}`}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
                        column.align === "right" && "flex-row-reverse",
                        sortedBy ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {column.label}
                      {sortedBy && activeDir === "desc" ? (
                        <ChevronDownIcon aria-hidden className="size-3" />
                      ) : (
                        <ChevronUpIcon aria-hidden className={cn("size-3", !sortedBy && "opacity-40")} />
                      )}
                    </button>
                  ) : (
                    column.label
                  )}
                </TableHead>
              )
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="py-6 text-center text-muted-foreground">
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            sorted.map((row) => (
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
  )
}

export { SortableTable }
