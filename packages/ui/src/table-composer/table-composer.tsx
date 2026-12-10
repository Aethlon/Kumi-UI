import * as React from "react"
import { Check, Minus, Plus, Table } from "@phosphor-icons/react"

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
  }

  return (
    <div data-slot="table-composer" className={cn(tableComposerVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <label htmlFor={textId} className="text-sm font-normal text-foreground">
            {label}
          </label>
          <p className="text-xs font-normal text-muted-foreground">Resize the grid, edit cells, then insert.</p>
        </div>
        <Badge variant="outline" className="font-dotmatrix" aria-live="polite">
          {rowCount} × {colCount}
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
        >
          {headerRow ? <Check weight="light" data-icon="inline-start" /> : null}
          Header row
        </Button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border/35">
        <table className="w-full min-w-72 table-fixed border-collapse">
          <tbody>
            {cells.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className="border border-border/35 p-1">
                    <Input
                      value={cell}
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

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          {current.length} chars
        </p>
        <Button type="button" size="sm" disabled={disabled} onClick={insertTable}>
          <Table weight="light" data-icon="inline-start" />
          Insert table
        </Button>
      </div>
    </div>
  )
}

export { TableComposer }
