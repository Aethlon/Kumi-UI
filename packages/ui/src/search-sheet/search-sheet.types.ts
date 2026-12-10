import type * as React from "react"

export interface SearchSheetResult {
  id: string
  title: string
  /** Secondary line or dotmatrix code shown under/next to the title. */
  meta?: string
  icon?: React.ReactNode
}

export interface SearchSheetProps {
  /** Searchable entries. Filtering is local (title + meta); replace with async results via onQueryChange. */
  results?: SearchSheetResult[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onSelect?: (id: string, result: SearchSheetResult) => void
  onQueryChange?: (query: string) => void
  triggerLabel?: string
  placeholder?: string
  title?: string
  description?: string
  side?: "top" | "right" | "bottom" | "left"
  id?: string
  className?: string
}
