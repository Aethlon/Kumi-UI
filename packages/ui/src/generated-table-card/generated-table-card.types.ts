import type * as React from "react"

/** A single cell value in a generated table. */
export type GeneratedTableCellValue = string | number

/** A row keyed by column `key`. Missing keys render as empty cells. */
export type GeneratedTableRow = Record<
  string,
  GeneratedTableCellValue | null | undefined
>

export interface GeneratedTableColumn {
  /** Row key this column reads. */
  key: string
  /** Header label shown in the table head and used in the TSV header. */
  label: string
  /** Cell alignment. Numeric columns default to right-aligned. */
  align?: "left" | "right"
  /** Render values in the dotmatrix face. Defaults to true for numbers. */
  numeric?: boolean
}

/** One generated result dataset. Regenerate cycles through `datasets`. */
export interface GeneratedTableDataset {
  /** Stable id, exposed as `data-dataset-id` on the card. */
  id: string
  /** Card title for this dataset. */
  title?: string
  /** Source note shown under the title for this dataset. */
  sourceNote?: string
  /** Screen-reader table caption for this dataset. */
  caption?: string
  columns: GeneratedTableColumn[]
  rows: GeneratedTableRow[]
}

export interface GeneratedTableCardProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "title"
> {
  /** Card title. Falls back to the active dataset title. */
  title?: string
  /**
   * Where the table came from, shown under the title. Falls back to the
   * active dataset note, then a verify-before-sharing reminder.
   */
  sourceNote?: string
  /** AI badge label. Defaults to "AI generated"; pass "" to hide the badge. */
  aiLabel?: string
  /** Screen-reader-only table caption. Defaults to title plus row count. */
  caption?: string
  /** Columns for single-dataset mode. Ignored when `datasets` is given. */
  columns?: GeneratedTableColumn[]
  /** Rows for single-dataset mode. Ignored when `datasets` is given. */
  rows?: GeneratedTableRow[]
  /** Datasets Regenerate cycles through. Takes precedence over columns/rows. */
  datasets?: GeneratedTableDataset[]
  /** Controlled active dataset index. Pair with `onDatasetChange`. */
  datasetIndex?: number
  /** Initial active dataset index when uncontrolled. Defaults to 0. */
  defaultDatasetIndex?: number
  /** Called with the next dataset when Regenerate cycles. */
  onDatasetChange?: (dataset: GeneratedTableDataset, index: number) => void
  /** Called with the next dataset when Regenerate cycles. Alias hook for analytics. */
  onRegenerate?: (dataset: GeneratedTableDataset, index: number) => void
  /** Called with the exact TSV payload after the copy attempt. */
  onCopyTsv?: (tsv: string) => void
  /** Copy button label. Defaults to "Copy TSV". */
  copyLabel?: string
  /** Copy button label while copied. Defaults to "Copied". */
  copiedLabel?: string
  /** Regenerate button label. Defaults to "Regenerate". */
  regenerateLabel?: string
  /**
   * Shows the Regenerate button. Defaults to true when more than one
   * dataset is supplied; the button stays hidden without datasets to cycle.
   */
  showRegenerate?: boolean
  /** Disables the Copy TSV and Regenerate buttons. */
  disabled?: boolean
}
