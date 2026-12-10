export interface VoiceComposerProps {
  value?: string
  defaultValue?: string
  placeholder?: string
  disabled?: boolean
  onValueChange?: (value: string) => void
  /** Fires with the trimmed message (typed or dictated text). */
  onSubmit?: (text: string) => void
  /** Fires whenever recording starts/stops, with elapsed seconds at stop. */
  onRecordingChange?: (recording: boolean, elapsedSeconds: number) => void
  className?: string
  id?: string
}
