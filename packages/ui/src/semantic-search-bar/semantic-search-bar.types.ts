export interface SemanticSearchBarProps {
  /** Additional classes merged onto the root form. */
  className?: string
  /** Form id, forwarded to the root element. */
  id?: string
  /** Accessible label for the input. Defaults to "Semantic search". */
  label?: string
  /** Input placeholder. */
  placeholder?: string
  /** Controlled query value. Omit for internal state. */
  value?: string
  /** Initial query value when uncontrolled. */
  defaultValue?: string
  /** Called on every keystroke with the new value. */
  onValueChange?: (value: string) => void
  /** Filter chip labels, e.g. `["Docs", "PDFs", "Tickets"]`. */
  filters?: string[]
  /** Controlled active filters. Omit for internal state. */
  activeFilters?: string[]
  /** Initially active filters when uncontrolled. */
  defaultActiveFilters?: string[]
  /** Called with the next active filter list on every chip toggle. */
  onFiltersChange?: (activeFilters: string[]) => void
  /** Called on submit with the trimmed query and active filters. */
  onSearch?: (query: string, activeFilters: string[]) => void
  /** Result count shown in the readout once a search is submitted. */
  resultCount?: number
}
