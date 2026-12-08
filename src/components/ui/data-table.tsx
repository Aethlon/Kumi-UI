import * as React from "react"

import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/ui/search-input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

interface DataTableColumn {
  key: string
  label: string
  sortable?: boolean
  className?: string
}

type DataRow = Record<string, string | number>

function DataTable({
  columns,
  rows,
  pageSize = 5,
  caption,
  className,
}: {
  columns: DataTableColumn[]
  rows: DataRow[]
  pageSize?: number
  caption?: string
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const [sortKey, setSortKey] = React.useState<string | null>(null)
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc")
  const [page, setPage] = React.useState(1)

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((row) =>
      columns.some((column) => String(row[column.key] ?? "").toLowerCase().includes(q)),
    )
  }, [rows, columns, query])

  const sorted = React.useMemo(() => {
    if (!sortKey) return filtered
    const copy = [...filtered].sort((a, b) =>
      String(a[sortKey]).localeCompare(String(b[sortKey]), undefined, { numeric: true }),
    )
    return sortDir === "asc" ? copy : copy.reverse()
  }, [filtered, sortKey, sortDir])

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const visible = sorted.slice((safePage - 1) * pageSize, safePage * pageSize)

  function toggleSort(key: string) {
    if (sortKey === key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"))
    } else {
      setSortKey(key)
      setSortDir("asc")
    }
  }

  return (
    <div data-slot="data-table" className={cn("grid w-full gap-3", className)}>
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={query}
          onValueChange={(value) => {
            setQuery(value)
            setPage(1)
          }}
          placeholder="Filter rows…"
          className="max-w-56"
        />
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {String(sorted.length).padStart(2, "0")} ROWS
          {sortKey ? ` · SORTED / ${sortKey.toUpperCase()} ${sortDir === "asc" ? "↑" : "↓"}` : ""}
        </p>
      </div>
      <Table>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key} className={cn("text-micro", column.className)}>
                {column.sortable ? (
                  <button
                    type="button"
                    onClick={() => toggleSort(column.key)}
                    aria-label={`Sort by ${column.label}`}
                    className="group inline-flex items-center gap-1.5 outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    {column.label}
                    <ChevronUpIcon
                      className={cn(
                        "size-3 transition-all duration-200",
                        sortKey === column.key
                          ? cn("rotate-0 text-brand opacity-100", sortDir === "desc" && "rotate-180")
                          : "opacity-0 group-hover:opacity-50",
                      )}
                    />
                  </button>
                ) : (
                  column.label
                )}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((row, index) => (
            <TableRow key={index}>
              {columns.map((column, columnIndex) => (
                <TableCell
                  key={column.key}
                  className={cn(
                    columnIndex === 0 ? "font-dotmatrix text-foreground" : undefined,
                    typeof row[column.key] === "number" && "font-dotmatrix",
                  )}
                >
                  {String(row[column.key] ?? "")}
                </TableCell>
              ))}
            </TableRow>
          ))}
          {visible.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="py-8 text-center">
                No rows match “{query}”.
              </TableCell>
            </TableRow>
          ) : null}
        </TableBody>
      </Table>
      <div className="flex items-center justify-between">
        <p className="font-dotmatrix text-xs text-muted-foreground">
          PAGE {safePage} / {pageCount}
        </p>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="sm"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeftIcon />
            Prev
          </Button>
          <Button
            variant="ghost"
            size="sm"
            disabled={safePage >= pageCount}
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
          >
            Next
            <ChevronRightIcon />
          </Button>
        </div>
      </div>
    </div>
  )
}

export { DataTable }
export type { DataTableColumn, DataRow }
