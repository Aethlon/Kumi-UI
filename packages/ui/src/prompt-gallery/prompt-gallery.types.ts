import type * as React from "react"

export interface PromptGalleryItem {
  id: string
  prompt: string
  category: string
  /** Dotmatrix uses count shown on the card. */
  uses?: number
  author?: string
}

export interface PromptGalleryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange" | "onCopy"> {
  items?: PromptGalleryItem[]
  /** Controlled active filter chip. Omit to manage internally. */
  value?: string
  defaultValue?: string
  onValueChange?: (category: string) => void
  onUse?: (item: PromptGalleryItem) => void
  onCopy?: (item: PromptGalleryItem) => void
  emptyLabel?: string
}

export const DEFAULT_PROMPT_GALLERY_ITEMS: PromptGalleryItem[] = [
  { id: "neon-alley", prompt: "rain-slick neon alley at dusk, vendor stalls steaming, cinematic haze", category: "Cinematic", uses: 1284, author: "mira" },
  { id: "paper-fox", prompt: "origami fox on a desk, soft window light, shallow depth of field", category: "Photographic", uses: 942, author: "tomas" },
  { id: "orbital-garden", prompt: "orbital garden ring, glass domes over fern terraces, dawn orbit light", category: "Sci-fi", uses: 764, author: "iko" },
  { id: "ink-harbor", prompt: "ink harbor sketch, moored fishing boats, loose crosshatching", category: "Illustration", uses: 631, author: "sana" },
  { id: "desert-transit", prompt: "desert transit station, mural wall, midday shadows, wide establishing shot", category: "Cinematic", uses: 512, author: "mira" },
  { id: "pixel-market", prompt: "pixel market stall at night, lanterns and crates, 16-bit palette", category: "Illustration", uses: 488, author: "noah" },
]
