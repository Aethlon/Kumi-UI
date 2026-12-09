import type * as React from "react"
import type { GenerationCardProps } from "../generation-card/generation-card.types"

export interface GenerationGridItem extends Omit<GenerationCardProps, "onSelect" | "onUpscale" | "onVary" | "onDownload" | "selected"> {
  id: string
}

export interface GenerationGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "defaultValue"> {
  items?: GenerationGridItem[]
  /** Extra skeleton placeholders appended after real items. */
  loadingCount?: number
  selectedId?: string | null
  onSelect?: (id: string) => void
  onUpscale?: (id: string) => void
  onVary?: (id: string) => void
  onDownload?: (id: string) => void
  emptyLabel?: string
}

export const DEFAULT_GENERATION_GRID_ITEMS: GenerationGridItem[] = [
  { id: "g1", prompt: "origami fox, window light", seed: 42107, model: "Illustrious XL", tone: "emerald", status: "ready" },
  { id: "g2", prompt: "neon alley at dusk, steam", seed: 90210, model: "Flux.1", tone: "violet", status: "ready" },
  { id: "g3", prompt: "orbital garden at dawn", seed: 137, model: "SD 3.5", tone: "sky", status: "ready" },
  { id: "g4", prompt: "ink harbor, moored boats", seed: 7741, model: "Illustrious XL", tone: "cyan", status: "loading", progress: 62 },
]
