export interface CascadeSelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface CascadeSelectProps {
  id?: string
  parentLabel?: string
  childLabel?: string
  parents: CascadeSelectOption[]
  childrenByParent: Record<string, CascadeSelectOption[]>
  parentValue?: string
  defaultParentValue?: string
  onParentChange?: (value: string) => void
  childValue?: string
  defaultChildValue?: string
  onChildChange?: (value: string) => void
  parentPlaceholder?: string
  childPlaceholder?: string
  disabled?: boolean
  className?: string
}
