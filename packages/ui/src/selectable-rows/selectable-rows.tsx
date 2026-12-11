import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { selectableRowsVariants, type SelectableRowsVariantProps } from "./selectable-rows.variants"
import type { SelectableRowsColumn, SelectableRowsProps, SelectableRowsRow } from "./selectable-rows.types"

function CellValue({ column, row }: { column: SelectableRowsColumn; row: SelectableRowsRow }) {
  if (column.render) return <>{column.render(row)}</>
  const value = row[column.key]
  const content = column.format ? column.format(value, row) : (value ?? "-")
  if (column.kind === "status") {
    const word = String(content ?? "").toLowerCase()
    const dot = /(live|pass|ok|done|healthy|complete)/.test(word)
      ? "bg-rx-emerald"
      : /(paused|warn|pending|flaky|degraded)/.test(word)
        ? "bg-rx-amber"
        : /(fail|error|down|breach|critical)/.test(word)
          ? "bg-rx-rose"
          : "bg-muted-foreground"
    return (
      <Badge
        variant="outline"
        className="gap-1.5 font-dotmatrix transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
      >
        <span aria-hidden data-status-dot className={cn("size-1.5 shrink-0 rounded-full", dot)} />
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

/* SelectableRows: leading checkboxes, a select-all header, a live count. */
function SelectableRows({
  className,
  variant,
  size,
  columns,
  rows,
  caption,
  label = "Selectable rows",
  selectedIds,
  defaultSelectedIds = [],
  onSelectionChange,
  rowLabel,
  emptyMessage = "No rows to show.",
  ...props
}: SelectableRowsProps & SelectableRowsVariantProps) {
  const [internalIds, setInternalIds] = React.useState<readonly string[]>(defaultSelectedIds)
  const activeIds = selectedIds ?? internalIds
  const active = new Set(activeIds)
  const allSelected = rows.length > 0 && rows.every((row) => active.has(row.id))
  const someSelected = !allSelected && rows.some((row) => active.has(row.id))

  function commit(nextIds: string[], row?: SelectableRowsRow) {
    if (selectedIds === undefined) setInternalIds(nextIds)
    onSelectionChange?.(nextIds, row)
  }

  function toggleRow(row: SelectableRowsRow, checked: boolean) {
    const next = checked
      ? [...activeIds.filter((id) => id !== row.id), row.id]
      : activeIds.filter((id) => id !== row.id)
    commit(next, row)
  }

  function toggleAll(checked: boolean) {
    commit(checked ? rows.map((row) => row.id) : [])
  }

  function clear() {
    commit([])
  }

  return (
    <div
      data-slot="selectable-rows"
      data-selected-count={activeIds.length}
      className={cn(selectableRowsVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <p aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {pad(activeIds.length)} selected
        </p>
        {activeIds.length > 0 ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clear}
            className="s02-overlay-in min-h-11 active:scale-[0.98]"
          >
            Clear selection
          </Button>
        ) : null}
      </div>
      <div className="border-t border-border/35">
        <Table aria-label={caption ? undefined : label}>
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <TableHeader>
            <TableRow>
              <TableHead className="w-10 pr-0">
                <Checkbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  disabled={rows.length === 0}
                  onCheckedChange={(checked) => toggleAll(Boolean(checked))}
                  aria-label="Select all rows"
                />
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
              rows.map((row) => {
                const checked = active.has(row.id)
                const name = rowLabel?.(row) ?? String(row.name ?? row.id)
                return (
                  <TableRow
                    key={row.id}
                    data-state={checked ? "selected" : undefined}
                    className="h-11 transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  >
                    <TableCell className="w-10 pr-0">
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(next) => toggleRow(row, Boolean(next))}
                        aria-label={`Select ${name}`}
                      />
                    </TableCell>
                    {columns.map((column) => (
                      <TableCell
                        key={column.key}
                        data-align={column.align}
                        className={cn(checked ? "text-foreground" : undefined, column.className)}
                      >
                        <CellValue column={column} row={row} />
                      </TableCell>
                    ))}
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export { SelectableRows }
