import * as React from "react"

import { SearchIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { filterableTableVariants, type FilterableTableVariantProps } from "./filterable-table.variants"
import type { FilterableTableColumn, FilterableTableProps, FilterableTableRow } from "./filterable-table.types"

function CellValue({ column, row }: { column: FilterableTableColumn; row: FilterableTableRow }) {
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

function pad(value: number) {
  return String(value).padStart(2, "0")
}

/* FilterableTable: a search input narrows rows across the given keys. */
function FilterableTable({
  className,
  variant,
  size,
  columns,
  rows,
  caption,
  label = "Filterable table",
  query,
  defaultQuery = "",
  onQueryChange,
  filterKeys,
  searchPlaceholder = "Filter rows...",
  searchLabel = "Filter rows",
  emptyMessage = "No rows match your filter.",
  ...props
}: FilterableTableProps & FilterableTableVariantProps) {
  const [internalQuery, setInternalQuery] = React.useState(defaultQuery)
  const activeQuery = query ?? internalQuery
  const keys = filterKeys ?? columns.map((column) => column.key)

  const filtered = React.useMemo(() => {
    const q = activeQuery.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((row) => keys.some((key) => String(row[key] ?? "").toLowerCase().includes(q)))
  }, [rows, keys, activeQuery])

  function update(next: string) {
    if (query === undefined) setInternalQuery(next)
    onQueryChange?.(next)
  }

  return (
    <div data-slot="filterable-table" className={cn(filterableTableVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full max-w-sm items-center gap-2">
          <SearchIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
          <Input
            value={activeQuery}
            onChange={(event) => update(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchLabel}
            className="min-w-0 flex-1"
          />
          {activeQuery ? (
            <Button type="button" variant="ghost" size="sm" onClick={() => update("")} aria-label="Clear filter">
              <XIcon aria-hidden data-icon="inline-start" />
              Clear
            </Button>
          ) : null}
        </div>
        <p aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {pad(filtered.length)} of {pad(rows.length)} rows
        </p>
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
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="py-6 text-center text-muted-foreground">
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((row) => (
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

export { FilterableTable }
