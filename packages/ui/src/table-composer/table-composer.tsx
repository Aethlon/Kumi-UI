import * as React from "react"
import {
  CheckIcon as Check,
  MinusIcon as Minus,
  PlusIcon as Plus,
  TableIcon as Table,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { Textarea } from "../textarea/textarea"
import { tableComposerVariants, type TableComposerVariantProps } from "./table-composer.variants"
import type { TableComposerProps } from "./table-composer.types"

const DEFAULT_CELLS = [
  ["Name", "Status", "Owner"],
  ["Alpha", "Running", "Ada"],
  ["Beta", "Done", "Ben"],
]

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Math.round(value) || min))
}

function buildCells(rows: number, cols: number) {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => DEFAULT_CELLS[r]?.[c] ?? ""),
  )
}

function resizeCells(cells: string[][], rows: number, cols: number) {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => cells[r]?.[c] ?? ""),
  )
}

function escapeCell(value: string) {
  return value.trim().replaceAll("|", "\\|")
}

/*
 * TableComposer — a mini grid editor (rows/columns, editable cells) whose
 * "Insert table" action appends a Markdown table to the controlled draft.
 */
function TableComposer({
  label = "Table",
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Draft text, inserted tables appear here…",
  initialRows = 3,
  initialColumns = 3,
  maxRows = 8,
  maxColumns = 6,
  defaultHeaderRow = true,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: TableComposerProps & TableComposerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? `table-composer-${generatedId}`
  const textId = `${fieldId}-draft`
  const [internal, setInternal] = React.useState(defaultValue)
  const [rowCount, setRowCount] = React.useState(() => clamp(initialRows, 1, maxRows))
  const [colCount, setColCount] = React.useState(() => clamp(initialColumns, 1, maxColumns))
  const [cells, setCells] = React.useState<string[][]>(() =>
    buildCells(clamp(initialRows, 1, maxRows), clamp(initialColumns, 1, maxColumns)),
  )
  const [headerRow, setHeaderRow] = React.useState(defaultHeaderRow)
  const [insertedLabel, setInsertedLabel] = React.useState("")
  const current = value ?? internal

  function setText(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function changeRows(next: number) {
    const clamped = clamp(next, 1, maxRows)
    setRowCount(clamped)
    setCells((prev) => resizeCells(prev, clamped, colCount))
  }

  function changeColumns(next: number) {
    const clamped = clamp(next, 1, maxColumns)
    setColCount(clamped)
    setCells((prev) => resizeCells(prev, rowCount, clamped))
  }

  function setCell(row: number, col: number, next: string) {
    setCells((prev) => prev.map((r, ri) => (ri === row ? r.map((v, ci) => (ci === col ? next : v)) : r)))
  }

  function insertTable() {
    const headerCells = headerRow
      ? cells[0].map((cell, c) => escapeCell(cell) || `Column ${c + 1}`)
      : cells[0].map((_, c) => `Column ${c + 1}`)
    const bodyCells = headerRow ? cells.slice(1) : cells
    const lines = [
      `| ${headerCells.join(" | ")} |`,
      `| ${headerCells.map(() => "---").join(" | ")} |`,
      ...bodyCells.map((row) => `| ${row.map((cell) => escapeCell(cell)).join(" | ")} |`),
    ]
    const table = lines.join("\n")
    const separator = current.trim() === "" ? "" : current.endsWith("\n\n") ? "" : current.endsWith("\n") ? "\n" : "\n\n"
    setText(`${current}${separator}${table}\n`)
    setInsertedLabel(`Table inserted · ${rowCount} × ${colCount}`)
  }

  return (
    <div
      data-slot="table-composer"
      data-rows={rowCount}
      data-columns={colCount}
      data-header-row={headerRow || undefined}
      data-inserted={insertedLabel ? "true" : undefined}
      className={cn(tableComposerVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <label htmlFor={textId} className="text-sm font-normal text-foreground">
            {label}
          </label>
          <p className="text-xs font-normal text-muted-foreground">Resize the grid, edit cells, then insert.</p>
        </div>
        <Badge variant="outline" className="font-dotmatrix" aria-live="polite">
          <span
            key={`${rowCount}x${colCount}`}
            data-slot="table-composer-size"
            className="inline-block tabular-nums s02-pop-in"
          >
            {rowCount} × {colCount}
          </span>
        </Badge>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1" role="group" aria-label="Rows">
          <span className="pr-1 text-xs font-normal text-muted-foreground">Rows</span>
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            disabled={disabled || rowCount <= 1}
            className="max-sm:min-h-11 max-sm:min-w-11"
            aria-label="Decrease rows"
            onClick={() => changeRows(rowCount - 1)}
          >
            <Minus weight="light" data-icon="inline-start" />
          </Button>
          <span className="min-w-6 text-center font-dotmatrix text-sm" aria-live="polite">
            {rowCount}
          </span>
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            disabled={disabled || rowCount >= maxRows}
            className="max-sm:min-h-11 max-sm:min-w-11"
            aria-label="Increase rows"
            onClick={() => changeRows(rowCount + 1)}
          >
            <Plus weight="light" data-icon="inline-start" />
          </Button>
        </div>
        <div className="flex items-center gap-1" role="group" aria-label="Columns">
          <span className="pr-1 text-xs font-normal text-muted-foreground">Columns</span>
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            disabled={disabled || colCount <= 1}
            className="max-sm:min-h-11 max-sm:min-w-11"
            aria-label="Decrease columns"
            onClick={() => changeColumns(colCount - 1)}
          >
            <Minus weight="light" data-icon="inline-start" />
          </Button>
          <span className="min-w-6 text-center font-dotmatrix text-sm" aria-live="polite">
            {colCount}
          </span>
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            disabled={disabled || colCount >= maxColumns}
            className="max-sm:min-h-11 max-sm:min-w-11"
            aria-label="Increase columns"
            onClick={() => changeColumns(colCount + 1)}
          >
            <Plus weight="light" data-icon="inline-start" />
          </Button>
        </div>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={disabled}
          aria-pressed={headerRow}
          onClick={() => setHeaderRow((prev) => !prev)}
          className="max-sm:min-h-11"
        >
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              headerRow ? "bg-brand" : "bg-muted-foreground/40",
            )}
          />
          {headerRow ? (
            <Check key="header-on" weight="light" data-icon="inline-start" className="text-brand s02-check-pop" />
          ) : null}
          Header row
        </Button>
      </div>

      <div
        data-slot="table-composer-grid"
        className="max-w-full overflow-x-auto overscroll-contain rounded-lg border border-border/35"
      >
        <table className="w-full min-w-72 table-fixed border-collapse">
          <tbody>
            {cells.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className="border border-border/35 p-1">
                    <Input
                      value={cell}
                      className="min-h-11 sm:min-h-9"
                      disabled={disabled}
                      aria-label={`Row ${r + 1} column ${c + 1}`}
                      placeholder={headerRow && r === 0 ? `Column ${c + 1}` : ""}
                      onChange={(event) => setCell(r, c, event.target.value)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <label htmlFor={textId} className="text-xs font-normal text-muted-foreground">
        Draft
      </label>
      <Textarea
        id={textId}
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => setText(event.target.value)}
      />

      <div
        aria-live="polite"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          insertedLabel ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="flex items-center gap-1.5 pt-0.5 text-xs font-normal text-muted-foreground">
            <Check weight="light" aria-hidden="true" className="size-3.5 shrink-0 text-rx-emerald" />
            <span className="font-dotmatrix">{insertedLabel}</span>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums" aria-live="polite">
          {current.length} chars
        </p>
        <Button type="button" size="sm" disabled={disabled} onClick={insertTable} className="max-sm:min-h-11">
          <Table weight="light" data-icon="inline-start" />
          Insert table
        </Button>
      </div>
    </div>
  )
}

export { TableComposer }
