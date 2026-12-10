export interface QuickEditorProps {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onSave?: (value: string) => void
  onCancel?: () => void
  /** Visible before the field; keep short (e.g. “Title”). */
  label?: string
  placeholder?: string
  id?: string
  autoFocus?: boolean
  disabled?: boolean
  className?: string
}
