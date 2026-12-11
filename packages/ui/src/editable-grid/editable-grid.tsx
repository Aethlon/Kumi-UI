"use client"

import { Fragment, useEffect, useRef, useState } from "react"
import {
  CheckIcon as Check,
  Loader2Icon as CircleNotch,
  PencilSimpleIcon as PencilSimple,
  XIcon as X,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Input } from "../input/input"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { editableGridVariants, type EditableGridVariantProps } from "./editable-grid.variants"
import type { EditableGridProps, EditableGridRow } from "./editable-grid.types"

const actionButtonClass =
  "inline-flex min-h-11 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-normal transition-[color,background-color,transform,opacity] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"

/**
 * EditableGrid — row-level editing with an explicit lifecycle: Edit swaps a
 * whole row into inputs, Save (optionally async) commits or surfaces an
 * error in-row, Cancel restores. Dirty rows show an Unsaved badge and a
 * successful save shows a transient Saved badge. Cell-at-a-time editing
 * without save state lives in `data-grid` instead.
 */
function EditableGrid({
  className,
  variant,
  columns = [],
  rows = [],
  onSave,
  onCancel,
  caption,
  labels,
  emptyMessage,
  ...props
}: EditableGridProps & EditableGridVariantProps) {
  const [items, setItems] = useState<EditableGridRow[]>(rows)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [savedId, setSavedId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const rowsRef = useRef(rows)
  const savedTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (rowsRef.current !== rows) {
      rowsRef.current = rows
      setItems(rows)
    }
  }, [rows])

  useEffect(() => () => window.clearTimeout(savedTimer.current), [])

  const editingRow = items.find((row) => row.id === editingId)
  const isDirty =
    editingRow !== undefined &&
    columns.some((column) => column.editable !== false && (draft[column.key] ?? "") !== (editingRow.values[column.key] ?? ""))

  const startEdit = (row: EditableGridRow) => {
    setEditingId(row.id)
    setDraft({ ...row.values })
    setError(null)
    setSavedId(null)
  }

  const cancel = (id: string) => {
    setEditingId(null)
    setDraft({})
    setError(null)
    onCancel?.(id)
  }

  const save = async () => {
    if (!editingRow || saving) return
    const nextRow: EditableGridRow = {
      ...editingRow,
      values: { ...editingRow.values, ...draft },
    }
    setSaving(true)
    setError(null)
    try {
      await onSave?.(nextRow)
      setItems((current) => current.map((row) => (row.id === nextRow.id ? nextRow : row)))
      setEditingId(null)
      setDraft({})
      setSavedId(nextRow.id)
      window.clearTimeout(savedTimer.current)
      savedTimer.current = window.setTimeout(() => setSavedId(null), 2500)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save changes.")
    } finally {
      setSaving(false)
    }
  }

  const colCount = columns.length + 1

  return (
    <div data-slot="editable-grid" className={cn(editableGridVariants({ variant }), className)} {...props}>
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key} data-align={column.align === "right" ? "right" : undefined} className={column.align === "center" ? "text-center" : undefined}>
                {column.label}
              </TableHead>
            ))}
            <TableHead data-align="right" className="w-44">
              <span className="sr-only">{labels?.actions ?? "Actions"}</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={colCount}>{emptyMessage ?? "No rows."}</TableCell>
            </TableRow>
          ) : (
            items.map((row) => {
              const editing = editingId === row.id
              return (
                <Fragment key={row.id}>
                  <TableRow data-editing={editing || undefined} data-state={editing ? "selected" : undefined}>
                    {columns.map((column) => (
                      <TableCell key={column.key} data-align={column.align === "right" ? "right" : undefined} className={cn(column.align === "center" && "text-center")}>
                        {editing && column.editable !== false ? (
                          <Input
                            aria-label={`${column.label} for row ${row.id}`}
                            value={draft[column.key] ?? ""}
                            disabled={saving}
                            onChange={(event) => setDraft((current) => ({ ...current, [column.key]: event.target.value }))}
                            className="h-11 min-h-11 py-1 s02-dialog-in"
                          />
                        ) : (
                          <span className="text-foreground">{row.values[column.key] || "\u2014"}</span>
                        )}
                      </TableCell>
                    ))}
                    <TableCell data-align="right">
                      {editing ? (
                        <span className="inline-flex flex-wrap items-center justify-end gap-1.5">
                          {isDirty ? (
                            <Badge variant="outline" className="border-transparent bg-rx-amber/12 font-dotmatrix text-rx-amber uppercase">
                              {labels?.unsaved ?? "Unsaved"}
                            </Badge>
                          ) : null}
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => void save()}
                            className={cn(actionButtonClass, "bg-primary text-primary-foreground hover:bg-primary/90")}
                          >
                            {saving ? (
                              <CircleNotch size={14} weight="light" aria-hidden className="animate-spin motion-reduce:animate-none" />
                            ) : (
                              <Check size={14} weight="light" aria-hidden />
                            )}
                            {saving ? (labels?.saving ?? "Saving\u2026") : (labels?.save ?? "Save")}
                          </button>
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => cancel(row.id)}
                            className={cn(actionButtonClass, "text-muted-foreground hover:bg-muted hover:text-foreground")}
                          >
                            <X size={14} weight="light" aria-hidden />
                            {labels?.cancel ?? "Cancel"}
                          </button>
                        </span>
                      ) : savedId === row.id ? (
                        <Badge variant="outline" className="border-transparent bg-rx-emerald/12 font-dotmatrix text-rx-emerald uppercase" aria-live="polite">
                          <Check size={12} weight="light" aria-hidden />
                          {labels?.saved ?? "Saved"}
                        </Badge>
                      ) : (
                        <button
                          type="button"
                          aria-label={`Edit row ${row.id}`}
                          onClick={() => startEdit(row)}
                          className={cn(actionButtonClass, "text-muted-foreground hover:bg-muted hover:text-foreground")}
                        >
                          <PencilSimple size={14} weight="light" aria-hidden />
                          {labels?.edit ?? "Edit"}
                        </button>
                      )}
                    </TableCell>
                  </TableRow>
                  {editing && error ? (
                    <TableRow key={`${row.id}-error`}>
                      <TableCell colSpan={colCount} className="whitespace-normal">
                        <span role="alert" className="s02-dialog-in inline-block text-destructive">
                          {error}
                        </span>
                      </TableCell>
                    </TableRow>
                  ) : null}
                </Fragment>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { EditableGrid }
