import * as React from "react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "../empty/empty"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../pagination/pagination"
import { SearchInput } from "../search-input/search-input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { ChevronRightIcon, ChevronUpIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

/*
 * DataTable — a composition, not a fork: Table primitives for the grid,
 * Checkbox for row selection, Badge for status, Button for row actions and
 * Pagination for paging. Generic over `Record<string, string | number>`.
 */

type DataRow = Record<string, string | number>

interface DataTableColumn {
  /** Row key to read. */
  key: string
  label: string
  sortable?: boolean
  align?: "left" | "right"
  /** `mono` for ids, `number` for right-aligned tabular figures, `status` for a Badge. */
  kind?: "text" | "mono" | "number" | "status"
  /** Values rendered with the brand tint (live emphasis) when `kind="status"`. */
  status?: { live?: readonly string[] }
  /** Custom cell content (overrides `kind`). */
  render?: (row: DataRow) => React.ReactNode
  /** Custom formatting for the raw value (e.g. thousands separators). */
  format?: (value: DataRow[string], row: DataRow) => React.ReactNode
  /** Promote the cell to foreground (usually the name column). */
  emphasis?: boolean
  className?: string
}

interface DataTableProps {
  columns: DataTableColumn[]
  rows: DataRow[]
  pageSize?: number
  caption?: string
  className?: string
  /** Adds a leading checkbox column and a selected count. */
  selectable?: boolean
  /** Stable row identity for selection; defaults to the row's original index. */
  getRowId?: (row: DataRow, index: number) => string
  /** Adds a trailing action button per row. */
  onRowAction?: (row: DataRow) => void
  rowActionLabel?: (row: DataRow) => string
  /** Accessible name for the table. */
  label?: string
}

function pad(value: number) {
  return String(value).padStart(2, "0")
}

/** 1 … 4 5 6 … 12 — always shows first, last and a window around the page. */
function pageWindow(page: number, pageCount: number): (number | "gap")[] {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, index) => index + 1)
  }
  const pages = new Set<number>([1, pageCount, page - 1, page, page + 1])
  const sorted = [...pages]
    .filter((candidate) => candidate >= 1 && candidate <= pageCount)
    .sort((a, b) => a - b)
  const window: (number | "gap")[] = []
  sorted.forEach((candidate, index) => {
    if (index > 0 && candidate - sorted[index - 1] > 1) window.push("gap")
    window.push(candidate)
  })
  return window
}

function DataTable({
  columns,
  rows,
  pageSize = 5,
  caption,
  className,
  selectable = false,
  getRowId,
  onRowAction,
  rowActionLabel,
  label = "Data table",
}: DataTableProps) {
  const [query, setQuery] = React.useState("")
  const [sortKey, setSortKey] = React.useState<string | null>(null)
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc")
  const [page, setPage] = React.useState(1)
  const [selected, setSelected] = React.useState<Set<string>>(new Set())

  const idOf = React.useCallback(
    (row: DataRow) => (getRowId ? getRowId(row, rows.indexOf(row)) : String(rows.indexOf(row))),
    [getRowId, rows],
  )

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((row) =>
      columns.some((column) =>
        String(row[column.key] ?? "")
          .toLowerCase()
          .includes(q),
      ),
    )
  }, [rows, columns, query])

  const sorted = React.useMemo(() => {
    if (!sortKey) return filtered
    const copy = [...filtered].sort((a, b) =>
      String(a[sortKey]).localeCompare(String(b[sortKey]), undefined, {
        numeric: true,
      }),
    )
    return sortDir === "asc" ? copy : copy.reverse()
  }, [filtered, sortKey, sortDir])

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const start = (safePage - 1) * pageSize
  const visible = sorted.slice(start, start + pageSize)

  const visibleIds = visible.map(idOf)
  const selectedOnPage = visibleIds.filter((id) => selected.has(id)).length
  const allOnPage = visible.length > 0 && selectedOnPage === visible.length
  const someOnPage = selectedOnPage > 0 && !allOnPage

  function toggleSort(key: string) {
    if (sortKey === key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setSortDir("asc")
    }
  }

  function toggleRow(id: string) {
    setSelected((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function togglePage() {
    setSelected((current) => {
      const next = new Set(current)
      if (allOnPage) {
        visibleIds.forEach((id) => next.delete(id))
      } else {
        visibleIds.forEach((id) => next.add(id))
      }
      return next
    })
  }

  const columnCount =
    columns.length + (selectable ? 1 : 0) + (onRowAction ? 1 : 0)

  return (
    <div
      data-slot="data-table"
      className={cn("grid w-full min-w-0 gap-3", className)}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={query}
          onValueChange={(value) => {
            setQuery(value)
            setPage(1)
          }}
          placeholder="Filter rows…"
          aria-label="Filter rows"
          className="min-h-11 w-full max-w-none sm:max-w-56"
        />
        <p
          aria-live="polite"
          className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
        >
          {pad(sorted.length)} of {pad(rows.length)} rows
        </p>
      </div>

      <Table containerClassName="rounded-xl" aria-label={caption ? undefined : label}>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <TableHeader>
          <TableRow>
            {selectable ? (
              <TableHead className="w-8 pr-0">
                <Checkbox
                  checked={allOnPage}
                  indeterminate={someOnPage}
                  onCheckedChange={togglePage}
                  disabled={visible.length === 0}
                  aria-label="Select all rows on this page"
                />
              </TableHead>
            ) : null}
            {columns.map((column) => {
              const sortedBy = sortKey === column.key
              const ariaSort: React.AriaAttributes["aria-sort"] = !column.sortable
                ? undefined
                : sortedBy
                  ? sortDir === "asc"
                    ? "ascending"
                    : "descending"
                  : "none"
              return (
                <TableHead
                  key={column.key}
                  data-align={column.align}
                  aria-sort={ariaSort}
                  className={cn("text-micro", column.className)}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(column.key)}
                      aria-label={`Sort by ${column.label}`}
                      className={cn(
                        "group/sort inline-flex min-h-11 items-center gap-1.5 rounded-md px-1 outline-none transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                        column.align === "right" && "flex-row-reverse",
                        sortedBy ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {column.label}
                      <ChevronUpIcon
                        aria-hidden
                        className={cn(
                          "size-3 transition-[transform,opacity,color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
                          sortedBy
                            ? cn(
                                "opacity-100",
                                sortDir === "desc" && "rotate-180",
                              )
                            : "-rotate-90 opacity-0 group-hover/sort:opacity-40",
                        )}
                      />
                    </button>
                  ) : (
                    column.label
                  )}
                </TableHead>
              )
            })}
            {onRowAction ? (
              <TableHead className="w-8 pr-0">
                <span className="sr-only">Actions</span>
              </TableHead>
            ) : null}
          </TableRow>
        </TableHeader>
        <TableBody key={`${safePage}-${sortKey ?? "none"}-${sortDir}-${query}`} className="s02-list-in">
          {visible.map((row) => {
            const id = idOf(row)
            const isSelected = selected.has(id)
            return (
              <TableRow key={id} data-state={isSelected ? "selected" : undefined}>
                {selectable ? (
                  <TableCell className="w-8 pr-0">
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => toggleRow(id)}
                      aria-label={`Select row ${id}`}
                    />
                  </TableCell>
                ) : null}
                {columns.map((column) => {
                  const raw = row[column.key]
                  const value = column.format
                    ? column.format(raw, row)
                    : column.render
                      ? column.render(row)
                      : column.kind === "status"
                        ? (
                            <Badge
                              variant="secondary"
                              className={cn(
                                "font-dotmatrix tracking-wide",
                                column.status?.live?.includes(String(raw)) &&
                                  "bg-brand/10 text-brand shadow-none",
                              )}
                            >
                              {String(raw ?? "")}
                            </Badge>
                          )
                        : String(raw ?? "")
                  return (
                    <TableCell
                      key={column.key}
                      data-align={column.align}
                      className={cn(
                        column.kind === "mono" && "font-dotmatrix text-foreground",
                        column.kind === "number" && "font-dotmatrix text-foreground",
                        column.emphasis && "text-foreground",
                        column.align === "right" && "text-right",
                        column.className,
                      )}
                    >
                      {value}
                    </TableCell>
                  )
                })}
                {onRowAction ? (
                  <TableCell className="w-8 pr-0 text-right">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      className="min-h-11 min-w-11 text-muted-foreground transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
                      aria-label={rowActionLabel ? rowActionLabel(row) : `Open row ${id}`}
                      onClick={() => onRowAction(row)}
                    >
                      <ChevronRightIcon />
                    </Button>
                  </TableCell>
                ) : null}
              </TableRow>
            )
          })}
          {visible.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={columnCount} className="py-8">
                <Empty className="min-h-0 p-0">
                  <EmptyHeader>
                    <EmptyTitle>No rows match “{query}”</EmptyTitle>
                    <EmptyDescription>
                      Clear the filter to see all {rows.length} rows again.
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="min-h-11 active:scale-[0.98]"
                      onClick={() => {
                        setQuery("")
                        setPage(1)
                      }}
                    >
                      Clear filter
                    </Button>
                  </EmptyContent>
                </Empty>
              </TableCell>
            </TableRow>
          ) : null}
        </TableBody>
      </Table>

      <div className="flex flex-col-reverse items-center gap-3 sm:flex-row sm:justify-between">
        <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {sorted.length === 0
            ? "No rows"
            : `${pad(start + 1)}–${pad(start + visible.length)} / ${pad(sorted.length)}`}
          {selectable ? ` · ${pad(selected.size)} selected` : ""}
        </p>
        <Pagination
          aria-label="Table pagination"
          className="mx-0 w-auto justify-end"
        >
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                className="min-h-11 min-w-11 active:scale-[0.98]"
                disabled={safePage <= 1}
                onClick={() => setPage(Math.max(1, safePage - 1))}
              />
            </PaginationItem>
            {pageWindow(safePage, pageCount).map((entry, index) =>
              entry === "gap" ? (
                <PaginationItem key={`gap-${index}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={entry}>
                  <PaginationLink
                    className="min-h-11 min-w-11 active:scale-[0.98]"
                    isActive={entry === safePage}
                    onClick={() => setPage(entry)}
                    aria-label={`Page ${entry}`}
                  >
                    {entry}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
            <PaginationItem>
              <PaginationNext
                className="min-h-11 min-w-11 active:scale-[0.98]"
                disabled={safePage >= pageCount}
                onClick={() => setPage(Math.min(pageCount, safePage + 1))}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}

export { DataTable }
export type { DataTableColumn, DataTableProps, DataRow }
