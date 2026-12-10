export interface QuickComposerProps {
  value?: string
  defaultValue?: string
  placeholder?: string
  disabled?: boolean
  maxLength?: number
  onValueChange?: (value: string) => void
  /** Fires with the trimmed one-line message on Enter or Send. */
  onSubmit?: (text: string) => void
  /** When set, an attach icon button is rendered. */
  onAttach?: () => void
  /** Fires when the microphone toggle changes. */
  onVoiceToggle?: (pressed: boolean) => void
  className?: string
  id?: string
}
