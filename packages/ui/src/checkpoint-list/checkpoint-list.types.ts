export type CheckpointKind = "auto" | "manual" | "milestone"

export interface CheckpointListItem {
  id: string
  label: string
  time: string
  step?: number
  note?: string
  kind?: CheckpointKind
}

export interface CheckpointListProps {
  checkpoints: CheckpointListItem[]
  title?: string
  subtitle?: string
  selectedId?: string
  defaultSelectedId?: string
  onSelect?: (id: string) => void
  onRestore?: (id: string) => void
  emptyLabel?: string
  density?: "comfortable" | "compact"
  className?: string
}
