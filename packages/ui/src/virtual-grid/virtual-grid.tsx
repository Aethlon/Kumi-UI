"use client"

import { useMemo, useRef, useState } from "react"

import { cn } from "@kumi/utils"

import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { virtualGridVariants, type VirtualGridVariantProps } from "./virtual-grid.variants"
import type { VirtualGridProps } from "./virtual-grid.types"

/**
 * VirtualGrid — renders only the rows inside (and just outside) the scroll
 * viewport, with spacer rows preserving total height so an arbitrarily long
 * dataset scrolls smoothly. The header sticks to the top of the scroll
 * region; the region itself is focusable and labelled for keyboard scroll.
 */
function VirtualGrid({
  className,
  variant,
  columns = [],
  rows = [],
  rowHeight = 37,
  height = 320,
  overscan = 8,
  caption,
  labels,
  emptyMessage,
  ...props
}: VirtualGridProps & VirtualGridVariantProps) {
  const [scrollTop, setScrollTop] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const { start, end } = useMemo(() => {
    const safeRowHeight = rowHeight > 0 ? rowHeight : 37
    const visibleCount = Math.ceil(height / safeRowHeight) + overscan * 2
    const firstVisible = Math.floor(scrollTop / safeRowHeight)
    const startIndex = Math.max(0, firstVisible - overscan)
    const endIndex = Math.min(rows.length, startIndex + visibleCount)
    return { start: startIndex, end: endIndex }
  }, [scrollTop, rows.length, rowHeight, height, overscan])

  const visibleRows = rows.slice(start, end)
  const topSpacer = start * rowHeight
  const bottomSpacer = (rows.length - end) * rowHeight
  const showingFrom = rows.length === 0 ? 0 : start + 1
  const showingTo = end

  const windowPercent = rows.length > 0 ? Math.min(100, (end / rows.length) * 100) : 0

  return (
    <div
      data-slot="virtual-grid"
      data-start={start}
      data-end={end}
      data-total={rows.length}
      className={cn(virtualGridVariants({ variant }), className)}
      {...props}
    >
      <div
        ref={containerRef}
        role="region"
        aria-label={typeof caption === "string" ? caption : "Scrollable data grid"}
        tabIndex={0}
        data-slot="virtual-grid-viewport"
        onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
        className="overflow-auto overscroll-contain focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        style={{ height }}
      >
        <Table>
          {caption ? <TableCaption>{caption}</TableCaption> : null}
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead
                  key={column.key}
                  data-align={column.align === "right" ? "right" : undefined}
                  className={cn("sticky top-0 z-10 bg-card", column.align === "center" && "text-center")}
                >
                  {column.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length}>{emptyMessage ?? "No rows."}</TableCell>
              </TableRow>
            ) : (
              <>
                {topSpacer > 0 ? (
                  <TableRow aria-hidden="true" className="hover:bg-transparent">
                    <TableCell colSpan={columns.length} style={{ height: topSpacer }} className="p-0 align-top" />
                  </TableRow>
                ) : null}
                {visibleRows.map((row, rowIndex) => (
                  <TableRow
                    key={row.id}
                    data-row-index={start + rowIndex}
                    style={{ height: rowHeight }}
                    className="transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  >
                    {columns.map((column) => (
                      <TableCell
                        key={column.key}
                        data-align={column.align === "right" ? "right" : undefined}
                        className={cn(column.align === "center" && "text-center")}
                      >
                        {row.values[column.key] ?? "\u2014"}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
                {bottomSpacer > 0 ? (
                  <TableRow aria-hidden="true" className="hover:bg-transparent">
                    <TableCell colSpan={columns.length} style={{ height: bottomSpacer }} className="p-0 align-top" />
                  </TableRow>
                ) : null}
              </>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center gap-3 border-t border-border/35 px-3 py-2" aria-live="polite">
        <span className="min-w-0 truncate font-dotmatrix text-xs text-muted-foreground">
          {(labels?.showing ?? "Showing {from}\u2013{to} of {total} rows")
            .replace("{from}", String(showingFrom))
            .replace("{to}", String(showingTo))
            .replace("{total}", String(rows.length))}
        </span>
        <span aria-hidden className="h-1 min-w-10 flex-1 overflow-hidden rounded-full bg-muted">
          <span
            data-slot="virtual-grid-progress"
            className="block h-full rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ width: `${windowPercent}%` }}
          />
        </span>
      </div>
    </div>
  )
}

export { VirtualGrid }
