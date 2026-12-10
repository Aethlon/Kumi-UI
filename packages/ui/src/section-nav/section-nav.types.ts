import type * as React from "react"

export interface SectionNavSection {
  id: string
  label: string
  href?: string
  description?: string
  disabled?: boolean
}

export interface SectionNavProps extends Omit<React.ComponentProps<"nav">, "onSelect"> {
  sections: SectionNavSection[]
  activeId?: string
  defaultActiveId?: string
  orientation?: "vertical" | "horizontal"
  title?: string
  onSelect?: (section: SectionNavSection) => void
}
