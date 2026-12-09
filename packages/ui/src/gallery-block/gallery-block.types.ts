import type * as React from "react"

/** Wall layout: CSS-columns masonry or a uniform grid. Mirrors the `layout` variant. */
export type GalleryBlockLayout = "masonry" | "grid"

/** Desktop column count. Mirrors the `columns` variant; mobile is always 2. */
export type GalleryBlockColumns = "2" | "3" | "4"

/** Thumb shape for a gallery piece. Masonry layouts vary it per piece. */
export type GalleryBlockAspect = "wide" | "landscape" | "square" | "portrait" | "tall"

export interface GalleryBlockItem {
  /** Stable key and selection id. */
  id: string
  /** Piece title — the caption bar headline and the start of the tile's accessible name. */
  title: string
  /** Optional second caption line shown in the hover/focus caption bar. */
  caption?: string
  /** Telemetry meta (seed, dimensions) rendered in `font-dotmatrix`. */
  meta?: string
  /** Kind facet shown as a badge in the caption bar; used by consumers to filter. */
  kind?: string
  /** Thumb source. Omit (or let it fail) to fall back to a matte `bg-muted` placeholder. */
  src?: string
  /** Thumb aspect. Defaults to `landscape`. */
  aspect?: GalleryBlockAspect
}

export interface GalleryBlockProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSelect"> {
  /** Small telemetry eyebrow above the section title. */
  eyebrow?: React.ReactNode
  /** Section heading, rendered as an `h2`. */
  title?: React.ReactNode
  /** One-line section intro shown under the title. */
  description?: React.ReactNode
  /** Header-side node (for example a filter control), rendered beside the piece count. */
  action?: React.ReactNode
  /** Pieces to render. Empty or omitted renders the quiet empty well. */
  items?: readonly GalleryBlockItem[]
  /** Controlled selected piece id. Omit for uncontrolled selection. */
  selectedId?: string | null
  /** Initial uncontrolled selection. */
  defaultSelectedId?: string | null
  /** Fired on every tile activation with the next selection (`null` when deselected). */
  onSelectedIdChange?: (nextId: string | null, item: GalleryBlockItem | null) => void
  /** Fired on every tile activation, whether selecting or deselecting. */
  onSelect?: (item: GalleryBlockItem) => void
  /** Whether the header shows the `{n} pieces` counter badge. Defaults to `true`. */
  showCount?: boolean
  /** Extra classes merged onto the masonry/grid list. */
  gridClassName?: string
}
