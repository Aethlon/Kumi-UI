"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@kumi/utils"

import { Checkbox } from "../checkbox/checkbox"
import { Input } from "../input/input"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { dataGridVariants, type DataGridVariantProps } from "./data-grid.variants"
import type { DataGridColumn, DataGridProps, DataGridRow } from "./data-grid.types"

/**
 * DataGrid — spreadsheet-style grid: click any editable cell to edit it in
 * place (Enter/blur commits, Escape cancels), with an optional checkbox
 * selection column. For row-at-a-time editing with an explicit save/cancel
 * lifecycle use `editable-grid` instead.
 */
function DataGrid({
  className,
  variant,
  columns = [],
  rows = [],
  selectable = false,
  selectedIds,
  onSelectionChange,
  onChange,
  caption,
  labels,
  emptyMessage,
  ...props
}: DataGridProps & DataGridVariantProps) {
  const [items, setItems] = useState<DataGridRow[]>(rows)
  const [editing, setEditing] = useState<{ rowId: string; columnKey: string } | null>(null)
  const [draft, setDraft] = useState("")
  const [internalSelected, setInternalSelected] = useState<string[]>(selectedIds ?? [])
  const rowsRef = useRef(rows)

  useEffect(() => {
    if (rowsRef.current !== rows) {
      rowsRef.current = rows
      setItems(rows)
    }
  }, [rows])

  const selected = selectedIds ?? internalSelected
  const allSelected = items.length > 0 && items.every((row) => selected.includes(row.id))
  const someSelected = !allSelected && items.some((row) => selected.includes(row.id))

  const applySelection = (ids: string[]) => {
    setInternalSelected(ids)
    onSelectionChange?.(ids)
  }

  const toggleRow = (id: string, checked: boolean) => {
    applySelection(checked ? [...selected, id] : selected.filter((current) => current !== id))
  }

  const toggleAll = (checked: boolean) => {
    applySelection(checked ? items.map((row) => row.id) : [])
  }

  const commit = () => {
    if (!editing) return
    const next = items.map((row) =>
      row.id === editing.rowId ? { ...row, values: { ...row.values, [editing.columnKey]: draft } } : row,
    )
    setItems(next)
    onChange?.(next)
    setEditing(null)
  }

  const startEdit = (row: DataGridRow, column: DataGridColumn) => {
    setEditing({ rowId: row.id, columnKey: column.key })
    setDraft(row.values[column.key] ?? "")
  }

  const cellText = (align: DataGridColumn["align"]) =>
    cn("font-normal", align === "right" && "text-right", align === "center" && "text-center")

  return (
    <div data-slot="data-grid" className={cn(dataGridVariants({ variant }), className)} {...props}>
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {selectable ? (
              <TableHead className="w-8 pr-0">
                <Checkbox
                  aria-label={labels?.selectAll ?? "Select all rows"}
                  checked={allSelected}
                  indeterminate={someSelected}
                  onCheckedChange={(checked: boolean) => toggleAll(checked)}
                />
              </TableHead>
            ) : null}
            {columns.map((column) => (
              <TableHead key={column.key} data-align={column.align === "right" ? "right" : undefined} className={column.align === "center" ? "text-center" : undefined}>
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length + (selectable ? 1 : 0)}>{emptyMessage ?? "No rows."}</TableCell>
            </TableRow>
          ) : (
            items.map((row) => (
              <TableRow key={row.id} data-state={selected.includes(row.id) ? "selected" : undefined} data-editing={editing?.rowId === row.id || undefined}>
                {selectable ? (
                  <TableCell className="w-8 pr-0">
                    <Checkbox
                      aria-label={(labels?.selectRow ?? "Select row {id}").replace("{id}", row.id)}
                      checked={selected.includes(row.id)}
                      onCheckedChange={(checked: boolean) => toggleRow(row.id, checked)}
                    />
                  </TableCell>
                ) : null}
                {columns.map((column) => {
                  const value = row.values[column.key] ?? ""
                  const isEditing = editing?.rowId === row.id && editing?.columnKey === column.key
                  return (
                    <TableCell key={column.key} data-align={column.align === "right" ? "right" : undefined} className={column.align === "center" ? "text-center" : undefined}>
                      {isEditing ? (
                        <Input
                          autoFocus
                          aria-label={`Edit ${column.label} for row ${row.id}`}
                          value={draft}
                          onChange={(event) => setDraft(event.target.value)}
                          onBlur={commit}
                          onKeyDown={(event) => {
                            if (event.key === "Enter") commit()
                            if (event.key === "Escape") setEditing(null)
                          }}
                          className="h-11 min-h-11 py-1 s02-dialog-in"
                        />
                      ) : column.editable === false ? (
                        <span className={cellText(column.align)}>{value || "\u2014"}</span>
                      ) : (
                        <button
                          type="button"
                          aria-label={`Edit ${column.label} for row ${row.id}`}
                          onClick={() => startEdit(row, column)}
                          className={cn(
                            "min-h-11 w-full rounded-md px-2 py-0.5 text-left text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:bg-accent motion-reduce:transition-none",
                            cellText(column.align),
                          )}
                        >
                          {value || <span className="text-muted-foreground/70">\u2014</span>}
                        </button>
                      )}
                    </TableCell>
                  )
                })}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { DataGrid }
