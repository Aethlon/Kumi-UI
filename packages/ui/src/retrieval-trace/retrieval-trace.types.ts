import type * as React from "react"

export type RetrievalTraceStage = "embedded" | "reranked" | "kept" | "dropped"

export interface RetrievalTraceChunk {
  id: string
  text: string
  /** Relevance score, 0–1. Always printed to two decimals next to its bar. */
  score: number
  source?: string
  stage?: RetrievalTraceStage
  vectorScore?: number
  keywordScore?: number
}

export interface RetrievalTraceProps extends React.HTMLAttributes<HTMLDivElement> {
  query: string
  chunks: RetrievalTraceChunk[]
  title?: string
  /** Total retrieval time in ms, printed in the stage summary. */
  totalMs?: number
  stageSummary?: string
  defaultSelectedId?: string
  selectedId?: string
  onChunkSelect?: (chunk: RetrievalTraceChunk) => void
}
