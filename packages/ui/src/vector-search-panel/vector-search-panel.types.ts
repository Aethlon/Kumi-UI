import type * as React from "react"

export interface VectorSearchResult {
  /** Stable result id. */
  id: string
  /** Result title. */
  title: string
  /** Source collection or document, shown in dotmatrix. */
  source?: string
  /** Relevance score 0–1, shown as a dotmatrix percent meter. */
  score: number
  /** Optional snippet under the title. */
  snippet?: string
  /** Optional kind label, e.g. `"chunk"` or `"doc"`. */
  kind?: string
}

export interface VectorSearchPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "results"> {
  /** Ranked results in display order. */
  results: VectorSearchResult[]
  /** Panel heading. Defaults to "Vector results". */
  heading?: string
  /** The vector query behind the ranking, shown in dotmatrix. */
  query?: string
  /** Controlled selected result id. Omit for internal selection. */
  selectedId?: string
  /** Initially selected result id when uncontrolled. */
  defaultSelectedId?: string
  /** Called with the clicked result. */
  onSelectResult?: (result: VectorSearchResult) => void
  /** Message shown when `results` is empty. */
  emptyMessage?: string
}
