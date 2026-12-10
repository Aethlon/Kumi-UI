import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Checkbox } from "../checkbox/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { columnVisibilityVariants, type ColumnVisibilityVariantProps } from "./column-visibility.variants"
import type { ColumnVisibilityColumn, ColumnVisibilityProps, ColumnVisibilityRow } from "./column-visibility.types"

function CellValue({ column, row }: { column: ColumnVisibilityColumn; row: ColumnVisibilityRow }) {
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

/* ColumnVisibility: checkboxes toggle which columns the table renders.
   The last visible column cannot be hidden. */
function ColumnVisibility({
  className,
  variant,
  size,
  columns,
  rows,
  caption,
  label = "Column visibility table",
  hiddenKeys,
  defaultHiddenKeys = [],
  onHiddenKeysChange,
  emptyMessage = "No rows to show.",
  ...props
}: ColumnVisibilityProps & ColumnVisibilityVariantProps) {
  const [internalHidden, setInternalHidden] = React.useState<readonly string[]>(defaultHiddenKeys)
  const activeHidden = hiddenKeys ?? internalHidden
  const hidden = new Set(activeHidden)
  const visibleColumns = columns.filter((column) => !hidden.has(column.key))
  const onlyVisible = visibleColumns.length <= 1

  function toggle(column: ColumnVisibilityColumn, checked: boolean) {
    const next = checked
      ? activeHidden.filter((key) => key !== column.key)
      : [...activeHidden.filter((key) => key !== column.key), column.key]
    if (hiddenKeys === undefined) setInternalHidden(next)
    onHiddenKeysChange?.(next)
  }

  return (
    <div data-slot="column-visibility" className={cn(columnVisibilityVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3" role="group" aria-label="Visible columns">
        <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">Columns</span>
        {columns.map((column) => {
          const visible = !hidden.has(column.key)
          const hideable = column.hideable !== false
          return (
            <span key={column.key} className="inline-flex items-center gap-2 text-sm font-normal text-foreground">
              <Checkbox
                checked={visible}
                disabled={!hideable || (visible && onlyVisible)}
                onCheckedChange={(checked) => toggle(column, Boolean(checked))}
                aria-label={`Show ${column.label} column`}
              />
              {column.label}
            </span>
          )
        })}
      </div>
      <div className="border-t border-border/35">
        <Table aria-label={caption ? undefined : label}>
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <TableHeader>
            <TableRow>
              {visibleColumns.map((column) => (
                <TableHead key={column.key} data-align={column.align} className={cn("text-micro", column.className)}>
                  {column.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={Math.max(visibleColumns.length, 1)} className="py-6 text-center text-muted-foreground">
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => (
                <TableRow key={row.id}>
                  {visibleColumns.map((column) => (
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

export { ColumnVisibility }
