import * as React from "react"
import { Microphone, Square } from "@phosphor-icons/react"

import { AudioWaveform } from "@/components/ui/audio-waveform"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { cn } from "@/lib/utils"

const WAVEFORM_DATA = [0.4, 0.8, 0.5, 1, 0.6, 0.9, 0.45, 0.75, 0.55, 0.85, 0.5, 0.7]

function formatElapsed(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

function VoiceInput({
  onTranscript,
  defaultTranscript = "Summarize the relay logs from this morning.",
  onToggle,
  disabled = false,
  className,
}: {
  onTranscript?: (text: string) => void
  defaultTranscript?: string
  onToggle?: (recording: boolean) => void
  disabled?: boolean
  className?: string
}) {
  const [recording, setRecording] = React.useState(false)
  const [elapsed, setElapsed] = React.useState(0)

  React.useEffect(() => {
    if (!recording) return
    const timer = setInterval(() => {
      setElapsed((current) => current + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [recording])

  function start() {
    setElapsed(0)
    setRecording(true)
    onToggle?.(true)
  }

  function stop(useTranscript: boolean) {
    setRecording(false)
    setElapsed(0)
    onToggle?.(false)
    if (useTranscript) onTranscript?.(defaultTranscript)
  }

  if (!recording) {
    return (
      <span data-slot="voice-input" className={cn("inline-flex", className)}>
        <IconButton
          label="Voice input"
          icon={<Microphone weight="light" aria-hidden />}
          disabled={disabled}
          onClick={start}
        />
      </span>
    )
  }

  const formatted = formatElapsed(elapsed)

  return (
    <span
      data-slot="voice-input"
      data-recording="true"
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-brand/10 py-1 pr-1 pl-1.5",
        className,
      )}
    >
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="Stop recording"
        onClick={() => stop(false)}
        className="shrink-0 bg-brand/10 text-brand hover:bg-brand/20 hover:text-brand"
      >
        <Square size={12} weight="fill" aria-hidden />
      </Button>
      <AudioWaveform
        data={WAVEFORM_DATA}
        playing
        label="Recording waveform"
        className="h-5 w-16 max-w-none shrink-0"
      />
      <span
        role="timer"
        aria-label={`Recording, ${formatted}`}
        className="font-dotmatrix text-xs text-brand tabular-nums"
      >
        {formatted}
      </span>
      <Button
        size="sm"
        aria-label="Use transcript"
        onClick={() => stop(true)}
        className="shrink-0"
      >
        Use
      </Button>
    </span>
  )
}

export { VoiceInput }
