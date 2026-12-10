import type * as React from "react"

export interface LogoStripEntry {
  id: string
  name: string
  /** Mark node (icon or monogram); falls back to initials from `name`. */
  mark?: React.ReactNode
}

export interface LogoStripProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "onSelect">{
  /** Dotmatrix caption above the tiles, e.g. "Trusted by". */
  label?: string
  /** Data-driven logos. Rendered when `children` is empty. */
  logos?: LogoStripEntry[]
  selectedId?: string | null
  /** When supplied, tiles become buttons reporting the logo id. */
  onSelect?: (id: string) => void
  children?: React.ReactNode
}

export interface LogoStripItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  name: string
  mark?: React.ReactNode
  active?: boolean
  children?: React.ReactNode
}
