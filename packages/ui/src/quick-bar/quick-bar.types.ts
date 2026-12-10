export interface QuickBarProps {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onSend?: (value: string) => void
  onAttach?: () => void
  /** Toggle handler for the mic button; omit to hide it. */
  onMicToggle?: (recording: boolean) => void
  placeholder?: string
  label?: string
  id?: string
  disabled?: boolean
  className?: string
}
