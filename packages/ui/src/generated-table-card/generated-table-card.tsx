import * as React from "react"

import {
  CheckIcon,
  CopyIcon,
  RefreshCwIcon as ArrowsClockwise,
  SparkleIcon as Sparkle,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import type {
  GeneratedTableCardProps,
  GeneratedTableColumn,
  GeneratedTableDataset,
  GeneratedTableRow,
} from "./generated-table-card.types"
import {
  generatedTableCardVariants,
  type GeneratedTableCardVariantProps,
} from "./generated-table-card.variants"

/** Collapse TSV-breaking whitespace so every row stays on one line. */
function sanitizeTsvCell(value: unknown): string {
  return String(value ?? "").replace(/[\t\r\n]+/g, " ")
}

/** Build the tab-separated payload Copy TSV writes to the clipboard. */
function buildGeneratedTableTsv(
  columns: GeneratedTableColumn[],
  rows: GeneratedTableRow[],
): string {
  const header = columns.map((column) => sanitizeTsvCell(column.label))
  const lines = rows.map((row) =>
    columns.map((column) => sanitizeTsvCell(row[column.key])).join("\t"),
  )
  return [header.join("\t"), ...lines].join("\n")
}

/** Clipboard write with a textarea fallback for non-secure contexts. */
async function copyText(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
    throw new Error("Clipboard API unavailable")
  } catch {
    try {
      const textarea = document.createElement("textarea")
      textarea.value = text
      textarea.style.position = "fixed"
      textarea.style.opacity = "0"
      document.body.appendChild(textarea)
      textarea.select()
      const copied = document.execCommand("copy")
      textarea.remove()
      return copied
    } catch {
      return false
    }
  }
}

function GeneratedTableCard({
  title,
  sourceNote,
  aiLabel = "AI generated",
  caption,
  columns,
  rows,
  datasets,
  datasetIndex,
  defaultDatasetIndex = 0,
  onDatasetChange,
  onRegenerate,
  onCopyTsv,
  copyLabel = "Copy TSV",
  copiedLabel = "Copied",
  regenerateLabel = "Regenerate",
  showRegenerate,
  disabled = false,
  variant,
  size,
  className,
  ...props
}: GeneratedTableCardProps & GeneratedTableCardVariantProps) {
  const datasetList = datasets ?? []
  const hasDatasets = datasetList.length > 0
  const [internalIndex, setInternalIndex] = React.useState(defaultDatasetIndex)
  const rawIndex = datasetIndex ?? internalIndex
  const activeIndex = hasDatasets
    ? ((rawIndex % datasetList.length) + datasetList.length) %
      datasetList.length
    : 0
  const activeDataset: GeneratedTableDataset | undefined = hasDatasets
    ? datasetList[activeIndex]
    : undefined

  const activeColumns = activeDataset?.columns ?? columns ?? []
  const activeRows = activeDataset?.rows ?? rows ?? []
  const resolvedTitle = title ?? activeDataset?.title ?? "Generated table"
  const resolvedSourceNote =
    sourceNote ??
    activeDataset?.sourceNote ??
    "Generated from your source — verify before sharing."
  const rowLabel = activeRows.length === 1 ? "row" : "rows"
  const resolvedCaption =
    caption ??
    activeDataset?.caption ??
    `${resolvedTitle} — ${activeRows.length} ${rowLabel}`
  const canRegenerate =
    (showRegenerate ?? true) && hasDatasets && datasetList.length > 1

  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  React.useEffect(() => {
    setCopied(false)
  }, [activeDataset?.id, activeIndex])

  async function handleCopyTsv() {
    if (disabled) return
    const tsv = buildGeneratedTableTsv(activeColumns, activeRows)
    await copyText(tsv)
    setCopied(true)
    onCopyTsv?.(tsv)
  }

  function handleRegenerate() {
    if (disabled || !hasDatasets || datasetList.length < 2) return
    const nextIndex = (activeIndex + 1) % datasetList.length
    const nextDataset = datasetList[nextIndex]
    if (datasetIndex === undefined) setInternalIndex(nextIndex)
    setCopied(false)
    if (nextDataset) {
      onDatasetChange?.(nextDataset, nextIndex)
      onRegenerate?.(nextDataset, nextIndex)
    }
  }

  return (
    <article
      data-slot="generated-table-card"
      data-dataset-index={hasDatasets ? activeIndex : undefined}
      data-dataset-id={activeDataset?.id}
      aria-disabled={disabled || undefined}
      className={cn(
        generatedTableCardVariants({ variant, size }),
        className,
      )}
      {...props}
    >
      <div
        data-slot="generated-table-card-header"
        className="flex flex-wrap items-start gap-x-3 gap-y-1.5"
      >
        <div className="min-w-0 flex-1">
          <div
            data-slot="generated-table-card-title"
            className="truncate text-sm font-normal text-foreground"
          >
            {resolvedTitle}
          </div>
          <p
            data-slot="generated-table-card-source-note"
            className="mt-0.5 text-xs font-normal break-words text-muted-foreground"
          >
            {resolvedSourceNote}
          </p>
        </div>
        {aiLabel ? (
          <Badge
            variant="secondary"
            data-slot="generated-table-card-ai-badge"
            className="shrink-0 gap-1 font-dotmatrix text-[0.65rem] tracking-wider text-brand uppercase"
          >
            <Sparkle size={12} weight="light" aria-hidden />
            {aiLabel}
          </Badge>
        ) : null}
      </div>

      <div
        key={activeDataset?.id ?? activeIndex}
        data-slot="generated-table-card-scroll"
        className="s02-pop-in min-w-0 max-w-full overflow-x-auto overscroll-x-contain rounded-lg border border-border/35 motion-reduce:animate-none"
      >
        <Table containerClassName="min-w-0">
          <TableCaption className="sr-only">{resolvedCaption}</TableCaption>
          <TableHeader>
            <TableRow>
              {activeColumns.map((column) => {
                const alignRight =
                  (column.align ?? (column.numeric ? "right" : "left")) ===
                  "right"
                return (
                  <TableHead
                    key={column.key}
                    scope="col"
                    data-align={alignRight ? "right" : undefined}
                    className={alignRight ? "text-right" : undefined}
                  >
                    {column.label}
                  </TableHead>
                )
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {activeRows.length > 0 ? (
              activeRows.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {activeColumns.map((column, columnIndex) => {
                    const value = row[column.key]
                    const alignRight =
                      (column.align ??
                        (column.numeric || typeof value === "number"
                          ? "right"
                          : "left")) === "right"
                    const numeric =
                      column.numeric ?? typeof value === "number"
                    return (
                      <TableCell
                        key={column.key}
                        data-align={alignRight ? "right" : undefined}
                        className={cn(
                          columnIndex === 0 && "text-foreground",
                          numeric && "font-dotmatrix",
                          alignRight && "text-right",
                        )}
                      >
                        {String(value ?? "")}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={Math.max(activeColumns.length, 1)}
                  className="py-6 text-center text-sm font-normal"
                >
                  No rows in this generated table yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div
        data-slot="generated-table-card-footer"
        className="flex flex-wrap items-center gap-2 border-t border-border/35 pt-3"
      >
        <span
          data-slot="generated-table-card-row-count"
          aria-live="polite"
          className="font-dotmatrix text-xs font-normal text-muted-foreground"
        >
          {activeRows.length} {rowLabel}
        </span>
        <div className="ms-auto flex shrink-0 flex-wrap items-center gap-1.5">
          {canRegenerate ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={disabled}
              onClick={handleRegenerate}
              aria-label={regenerateLabel}
              data-slot="generated-table-card-regenerate"
              className="min-h-11 gap-1"
            >
              <ArrowsClockwise
                size={16}
                weight="light"
                data-icon="inline-start"
                aria-hidden
              />
              {regenerateLabel}
            </Button>
          ) : null}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={handleCopyTsv}
            aria-label={copied ? copiedLabel : copyLabel}
            data-slot="generated-table-card-copy-tsv"
            className="min-h-11 gap-1"
          >
            {copied ? (
              <CheckIcon
                data-icon="inline-start"
                className="text-brand"
                aria-hidden
              />
            ) : (
              <CopyIcon data-icon="inline-start" aria-hidden />
            )}
            <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
          </Button>
        </div>
      </div>
    </article>
  )
}

export { GeneratedTableCard }
