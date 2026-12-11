import * as React from "react"
import { MicrophoneIcon as Microphone, StopIcon as Stop } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import type { VoiceWaveformInputProps } from "./voice-waveform-input.types"
import {
  voiceWaveformInputVariants,
  type VoiceWaveformInputVariantProps,
} from "./voice-waveform-input.variants"

/** Deterministic bar heights (no Math.random → SSR-stable). */
function barHeight(index: number, total: number, active: boolean): number {
  const wave = Math.abs(Math.sin((index + 1) * 1.7) * 0.65 + Math.sin((index + 1) * 0.6) * 0.35)
  const envelope = 1 - Math.abs(index - total / 2) / (total / 2) * 0.45
  const base = 14 + wave * 62 * envelope
  return active ? Math.round(base) : Math.round(base * 0.45)
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

function formatTimer(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

function VoiceWaveformInput({
  recording,
  defaultRecording = false,
  onRecordingChange,
  onStop,
  bars = 24,
  label = "Voice input",
  disabled,
  className,
  variant,
  size,
}: VoiceWaveformInputProps & VoiceWaveformInputVariantProps) {
  const [internal, setInternal] = React.useState(defaultRecording)
  const [elapsed, setElapsed] = React.useState(0)
  const reducedMotion = usePrefersReducedMotion()
  const isRecording = recording ?? internal
  const animateBars = isRecording && !reducedMotion

  React.useEffect(() => {
    if (!isRecording) return
    setElapsed(0)
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000)
    return () => window.clearInterval(timer)
  }, [isRecording])

  function toggle() {
    const next = !isRecording
    if (recording === undefined) setInternal(next)
    onRecordingChange?.(next)
    if (!next) onStop?.(elapsed)
  }

  return (
    <div
      data-slot="voice-waveform-input"
      data-state={isRecording ? "recording" : "idle"}
      className={cn(voiceWaveformInputVariants({ variant, size }), className)}
    >
      <Button
        type="button"
        size="icon"
        variant={isRecording ? "destructive" : "secondary"}
        disabled={disabled}
        aria-pressed={isRecording}
        aria-label={isRecording ? "Stop recording" : "Start recording"}
        onClick={toggle}
        className="max-sm:min-h-11 max-sm:min-w-11 shrink-0"
      >
        {isRecording ? (
          <Stop size={16} weight="light" aria-hidden />
        ) : (
          <Microphone size={16} weight="light" aria-hidden />
        )}
      </Button>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div
          aria-hidden
          className="flex h-8 min-w-0 items-center gap-[3px] overflow-hidden"
        >
          {Array.from({ length: bars }, (_, index) => (
            <span
              key={index}
              data-slot="voice-bar"
              className={cn(
                "w-[3px] shrink-0 rounded-lg transition-[height,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                isRecording ? "bg-rx-rose" : "bg-muted-foreground/50",
                animateBars && "motion-safe:animate-pulse",
              )}
              style={{
                height: `${barHeight(index, bars, isRecording)}%`,
                animationDelay: animateBars ? `${index * 60}ms` : undefined,
                animationDuration: animateBars ? "900ms" : undefined,
              }}
            />
          ))}
        </div>
        <p aria-live="polite" className="truncate font-normal text-muted-foreground">
          {isRecording ? "Recording…" : label}
        </p>
      </div>

      <span
        aria-label={isRecording ? `Recording, ${formatTimer(elapsed)} elapsed` : "Not recording"}
        className={cn(
          "shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums",
          isRecording && "text-rx-rose",
        )}
      >
        {formatTimer(elapsed)}
      </span>
    </div>
  )
}

export { VoiceWaveformInput }
