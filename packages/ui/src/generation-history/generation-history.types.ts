import type * as React from "react"

export type GenerationHistoryStatus = "done" | "running" | "failed"
export type GenerationHistoryFilter = "all" | GenerationHistoryStatus

export interface GenerationHistoryItem {
  id: string
  prompt: string
  /** Dotmatrix timestamp, e.g. "08:42" or "TODAY 08:42". */
  timestamp: string
  model?: string
  seed?: number | string
  status: GenerationHistoryStatus
}

export interface GenerationHistoryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange" | "onSelect"> {
  items?: GenerationHistoryItem[]
  selectedId?: string | null
  defaultSelectedId?: string | null
  onSelect?: (item: GenerationHistoryItem) => void
  filter?: GenerationHistoryFilter
  defaultFilter?: GenerationHistoryFilter
  onFilterChange?: (filter: GenerationHistoryFilter) => void
  emptyLabel?: string
}

export const DEFAULT_GENERATION_HISTORY_ITEMS: GenerationHistoryItem[] = [
  { id: "h1", prompt: "origami fox on a sunlit desk", timestamp: "08:42", model: "Illustrious XL", seed: 42107, status: "done" },
  { id: "h2", prompt: "neon alley at dusk, steam rising", timestamp: "08:37", model: "Flux.1 schnell", seed: 90210, status: "done" },
  { id: "h3", prompt: "orbital garden ring, dawn light", timestamp: "08:31", model: "SD 3.5", seed: 137, status: "running" },
  { id: "h4", prompt: "ink harbor sketch, fishing boats", timestamp: "08:24", model: "Illustrious XL", seed: 7741, status: "failed" },
  { id: "h5", prompt: "desert transit station mural", timestamp: "08:12", model: "SDXL Turbo", seed: 555, status: "done" },
]
