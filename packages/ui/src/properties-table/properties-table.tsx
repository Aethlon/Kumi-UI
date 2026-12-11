"use client"

import { useEffect, useRef, useState } from "react"
import { CheckIcon as Check, PencilSimpleIcon as PencilSimple, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { propertiesTableVariants, type PropertiesTableVariantProps } from "./properties-table.variants"
import type { PropertiesTableProps, PropertyRow } from "./properties-table.types"

const iconButtonClass =
  "inline-flex size-11 min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"

/**
 * PropertiesTable — entity attributes as label/value rows. Editable values
 * get a pencil affordance; editing swaps the value for an Input committed on
 * Enter/blur/check and cancelled with Escape or the cross button.
 * Uncontrolled by default (internal copy), or parent-controlled when the
 * parent re-renders with new `properties` after `onValueChange`.
 */
function PropertiesTable({
  className,
  variant,
  properties = [],
  onValueChange,
  caption,
  labels,
  emptyMessage,
  ...props
}: PropertiesTableProps & PropertiesTableVariantProps) {
  const [items, setItems] = useState<PropertyRow[]>(properties)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState("")
  const propertiesRef = useRef(properties)

  useEffect(() => {
    if (propertiesRef.current !== properties) {
      propertiesRef.current = properties
      setItems(properties)
    }
  }, [properties])

  const startEdit = (row: PropertyRow) => {
    setEditingId(row.id)
    setDraft(row.value)
  }

  const commit = (id: string) => {
    setItems((current) => current.map((row) => (row.id === id ? { ...row, value: draft } : row)))
    onValueChange?.(id, draft)
    setEditingId(null)
  }

  const cancel = () => setEditingId(null)

  return (
    <div data-slot="properties-table" className={cn(propertiesTableVariants({ variant }), className)} {...props}>
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            <TableHead>{labels?.property ?? "Property"}</TableHead>
            <TableHead>{labels?.value ?? "Value"}</TableHead>
            <TableHead className="w-20">
              <span className="sr-only">{labels?.actions ?? "Actions"}</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3}>{emptyMessage ?? "No properties."}</TableCell>
            </TableRow>
          ) : (
            items.map((row) => {
              const editing = editingId === row.id
              const editable = row.editable !== false
              return (
                <TableRow key={row.id}>
                  <TableCell className="text-muted-foreground">{row.label}</TableCell>
                  <TableCell className="min-w-40 whitespace-normal">
                    {editing ? (
                      <Input
                        autoFocus
                        aria-label={`Value for ${row.label}`}
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        onBlur={() => commit(row.id)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") commit(row.id)
                          if (event.key === "Escape") cancel()
                        }}
                        className="s02-pop-in h-11 min-h-11 py-1"
                      />
                    ) : (
                      <>
                        <span className="text-foreground">{row.value}</span>
                        {row.hint ? <span className="mt-0.5 block text-xs text-muted-foreground">{row.hint}</span> : null}
                      </>
                    )}
                  </TableCell>
                  <TableCell data-align="right">
                    {editing ? (
                      <span className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={`Save ${row.label}`}
                          className={iconButtonClass}
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => commit(row.id)}
                        >
                          <Check size={16} weight="light" aria-hidden />
                        </button>
                        <button
                          type="button"
                          aria-label={`Cancel editing ${row.label}`}
                          className={iconButtonClass}
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={cancel}
                        >
                          <X size={16} weight="light" aria-hidden />
                        </button>
                      </span>
                    ) : editable ? (
                      <button
                        type="button"
                        aria-label={`Edit ${row.label}`}
                        className={iconButtonClass}
                        onClick={() => startEdit(row)}
                      >
                        <PencilSimple size={16} weight="light" aria-hidden />
                      </button>
                    ) : null}
                  </TableCell>
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { PropertiesTable }
