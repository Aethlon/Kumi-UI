import type * as React from "react"

/** One selectable template row in the gallery grid. */
export interface TemplateGalleryTemplate {
  /** Stable identifier, reported back through the selection callbacks. */
  id: string
  /** Display title. The search field filters on this text. */
  title: string
  /** Category label shown on the card badge and matched by the category chips. */
  category: string
  /** Optional one-line summary under the title. */
  description?: string
  /** Optional telemetry footer, for example "12 SCENES" or "PDF · DOCX". */
  meta?: string
  /** Optional short badge opposite the category, for example "Popular". */
  badgeLabel?: string
}

export interface TemplateGalleryProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  /** Templates to browse. Filtering is internal unless controlled below. */
  templates: TemplateGalleryTemplate[]
  /**
   * Category labels for the chips row, in display order. Defaults to the
   * unique categories found in `templates`. An "All" chip is always added.
   */
  categories?: string[]
  /** Controlled selected template id. */
  selectedId?: string
  /** Initial selected template id for the uncontrolled case. */
  defaultSelectedId?: string
  /** Called with the new id whenever a card is activated. */
  onSelectedIdChange?: (id: string) => void
  /** Called with the full template whenever a card is activated. */
  onTemplateSelect?: (template: TemplateGalleryTemplate) => void
  /** Controlled search text. Filters cards by title. */
  query?: string
  /** Initial search text for the uncontrolled case. */
  defaultQuery?: string
  /** Called whenever the search text changes. */
  onQueryChange?: (query: string) => void
  /** Controlled active category. `"All"` shows every category. */
  category?: string
  /** Initial active category for the uncontrolled case. Defaults to `"All"`. */
  defaultCategory?: string
  /** Called whenever the active category changes. */
  onCategoryChange?: (category: string) => void
  /** Placeholder shown in the search field. */
  searchPlaceholder?: string
  /** Accessible label for the search field. */
  searchLabel?: string
  /** Heading shown in the empty state. */
  emptyTitle?: string
  /** Supporting copy shown in the empty state. */
  emptyDescription?: string
  /** Label for the empty-state action that resets search and category. */
  clearFiltersLabel?: string
}
