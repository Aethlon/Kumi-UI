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
  /** Controlled recording state. Omit to let the component own it. */
  recording?: boolean
  /** Initial recording state for uncontrolled use. Defaults to false. */
  defaultRecording?: boolean
  className?: string
  id?: string
}
