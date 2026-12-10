export interface RewindStep {
  id: string
  label: string
  time: string
}

export interface RewindControlsProps {
  steps: RewindStep[]
  title?: string
  value?: number
  defaultValue?: number
  onChange?: (index: number, step: RewindStep) => void
  onRewind?: (index: number, step: RewindStep) => void
  disabled?: boolean
  density?: "comfortable" | "compact"
  className?: string
}
