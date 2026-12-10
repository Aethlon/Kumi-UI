export interface VoiceWaveformInputProps {
  /** Controlled recording state. */
  recording?: boolean
  defaultRecording?: boolean
  onRecordingChange?: (recording: boolean) => void
  /** Fired on stop with the elapsed recording seconds. */
  onStop?: (seconds: number) => void
  /** Number of waveform bars. Defaults to 24. */
  bars?: number
  label?: string
  disabled?: boolean
  className?: string
}
