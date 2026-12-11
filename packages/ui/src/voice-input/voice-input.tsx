import * as React from "react"
import { MicrophoneIcon as Microphone, SquareIcon as Square } from "@kumi/icons"

import { AudioWaveform } from "../audio-waveform/audio-waveform"
import { Button } from "../button/button"
import { IconButton } from "../icon-button/icon-button"
import { cn } from "@kumi/utils"

const WAVEFORM_DATA = [0.4, 0.8, 0.5, 1, 0.6, 0.9, 0.45, 0.75, 0.55, 0.85, 0.5, 0.7]

function formatElapsed(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

/*
 * VoiceInput — a mic toggle that reveals a live waveform, elapsed timer and
 * transcript handoff inline while recording. The reveal is a grid-track tween,
 * never an instant swap; the waveform carries the rose recording hue.
 */
function VoiceInput({
  onTranscript,
  defaultTranscript = "Summarize the relay logs from this morning.",
  onToggle,
  recording: controlledRecording,
  defaultRecording = false,
  disabled = false,
  className,
}: {
  onTranscript?: (text: string) => void
  defaultTranscript?: string
  onToggle?: (recording: boolean) => void
  /** Controlled recording state. Omit to let the component own it. */
  recording?: boolean
  /** Initial recording state when uncontrolled. */
  defaultRecording?: boolean
  disabled?: boolean
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultRecording)
  const recording = controlledRecording ?? internal
  const [elapsed, setElapsed] = React.useState(0)

  React.useEffect(() => {
    if (!recording) {
      setElapsed(0)
      return
    }
    const timer = window.setInterval(() => {
      setElapsed((current) => current + 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [recording])

  function start() {
    setElapsed(0)
    setInternal(true)
    onToggle?.(true)
  }

  function stop(useTranscript: boolean) {
    setInternal(false)
    setElapsed(0)
    onToggle?.(false)
    if (useTranscript) onTranscript?.(defaultTranscript)
  }

  const formatted = formatElapsed(elapsed)

  return (
    <span
      data-slot="voice-input"
      data-state={recording ? "recording" : "idle"}
      className={cn("inline-flex min-w-0 items-center gap-1.5", className)}
    >
      <IconButton
        label={recording ? "Stop recording" : "Voice input"}
        icon={
          recording ? (
            <Square weight="fill" aria-hidden />
          ) : (
            <Microphone weight="light" aria-hidden />
          )
        }
        pressed={recording}
        disabled={disabled}
        onClick={() => (recording ? stop(false) : start())}
        className={cn(
          "max-sm:min-h-11 max-sm:min-w-11",
          recording && "bg-rx-rose/10 text-rx-rose hover:bg-rx-rose/20 hover:text-rx-rose",
        )}
      />
      <span
        aria-hidden={!recording}
        inert={!recording}
        data-slot="voice-input-recording"
        className={cn(
          "grid min-w-0 transition-[grid-template-rows,grid-template-columns,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          recording
            ? "[grid-template-rows:1fr] [grid-template-columns:1fr] opacity-100"
            : "[grid-template-rows:0fr] [grid-template-columns:0fr] opacity-0",
        )}
      >
        <span className="min-h-0 min-w-0 overflow-hidden">
          <span className="inline-flex items-center gap-2 rounded-full bg-rx-rose/10 py-0.5 pr-1 pl-1.5">
            <AudioWaveform
              data={WAVEFORM_DATA}
              playing={recording}
              label="Recording waveform"
              className="h-5 w-16 max-w-none shrink-0 [&_span]:bg-rx-rose"
            />
            <span
              role="timer"
              aria-label={`Recording, ${formatted}`}
              className="font-dotmatrix text-xs text-rx-rose tabular-nums"
            >
              {formatted}
            </span>
            <Button
              size="sm"
              aria-label="Use transcript"
              disabled={disabled}
              onClick={() => stop(true)}
              className="max-sm:min-h-11 shrink-0"
            >
              Use
            </Button>
          </span>
        </span>
      </span>
    </span>
  )
}

export { VoiceInput }
