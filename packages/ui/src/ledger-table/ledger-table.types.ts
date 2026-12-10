import type * as React from "react"

/** One ledger movement. `debit`/`credit` are amounts in `currency`. */
export interface LedgerEntry {
  id: string
  date?: string
  description: React.ReactNode
  account?: React.ReactNode
  debit?: number
  credit?: number
}

export interface LedgerTableLabels {
  date?: string
  description?: string
  account?: string
  debit?: string
  credit?: string
  balance?: string
  total?: string
}

export interface LedgerTableProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: LedgerEntry[]
  openingBalance?: number
  currency?: string
  caption?: React.ReactNode
  labels?: LedgerTableLabels
  emptyMessage?: React.ReactNode
}
