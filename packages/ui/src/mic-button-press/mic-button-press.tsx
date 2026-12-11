import * as React from "react"
import { MicrophoneIcon as Microphone } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { micButtonPressVariants, type MicButtonPressVariantProps } from "./mic-button-press.variants"
import type { MicButtonPressProps } from "./mic-button-press.types"

/*
 * MicButtonPress — press-and-hold microphone control. Holding the button
 * (pointer or Space) starts recording with a live dotmatrix timer; releasing
 * ends it and reports the duration. There is no click-to-toggle mode.
 */
function formatElapsed(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

function MicButtonPress({
  label = "Hold to record",
  recordingLabel = "Recording, release to stop",
  disabled = false,
  onPressStart,
  onPressEnd,
  onRecordingChange,
  variant,
  size,
  className,
  ...props
}: MicButtonPressProps & MicButtonPressVariantProps) {
  const [recording, setRecording] = React.useState(false)
  const [elapsed, setElapsed] = React.useState(0)
  const elapsedRef = React.useRef(0)
  const recordingRef = React.useRef(false)
  // Latest callbacks/disabled via refs keep start/stop stable, so the
  // unmount cleanup below never fires mid-recording on a re-render.
  const handlersRef = React.useRef({ disabled, onPressStart, onPressEnd, onRecordingChange })
  handlersRef.current = { disabled, onPressStart, onPressEnd, onRecordingChange }

  React.useEffect(() => {
    if (!recording) return
    const timer = setInterval(() => {
      elapsedRef.current += 1
      setElapsed(elapsedRef.current)
    }, 1000)
    return () => clearInterval(timer)
  }, [recording])

  const start = React.useCallback(() => {
    const handlers = handlersRef.current
    if (handlers.disabled || recordingRef.current) return
    recordingRef.current = true
    elapsedRef.current = 0
    setElapsed(0)
    setRecording(true)
    handlers.onPressStart?.()
    handlers.onRecordingChange?.(true)
  }, [])

  const stop = React.useCallback(() => {
    if (!recordingRef.current) return
    recordingRef.current = false
    const duration = elapsedRef.current
    setRecording(false)
    handlersRef.current.onPressEnd?.(duration)
    handlersRef.current.onRecordingChange?.(false)
    elapsedRef.current = 0
    setElapsed(0)
  }, [])

  React.useEffect(
    () => () => {
      stop()
    },
    [stop],
  )

  const formatted = formatElapsed(elapsed)

  return (
    <span
      data-slot="mic-button-press"
      data-recording={recording || undefined}
      className={cn(
        micButtonPressVariants({ variant, size }),
        recording && "border-rx-rose/35 bg-rx-rose/10 text-rx-rose",
        className,
      )}
      {...props}
    >
      <Button
        type="button"
        variant="ghost"
        size={size === "sm" ? "icon-sm" : "icon"}
        disabled={disabled}
        aria-disabled={disabled || undefined}
        aria-pressed={recording}
        aria-label={recording ? `${recordingLabel}, ${formatted}` : label}
        onPointerDown={(event) => {
          event.preventDefault()
          start()
        }}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
        onKeyDown={(event) => {
          if ((event.key === " " || event.key === "Enter") && !event.repeat) {
            event.preventDefault()
            start()
          }
        }}
        onKeyUp={(event) => {
          if (event.key === " " || event.key === "Enter") {
            event.preventDefault()
            stop()
          }
        }}
        onClick={(event) => event.preventDefault()}
        onContextMenu={(event) => event.preventDefault()}
        className={cn(
          "max-sm:size-11 touch-none select-none motion-reduce:transition-none",
          recording &&
            "scale-[0.98] hover:scale-[0.98] active:scale-[0.98] bg-rx-rose/15 text-rx-rose hover:bg-rx-rose/20 hover:text-rx-rose",
        )}
      >
        <Microphone aria-hidden />
      </Button>
      <span className="text-xs font-normal text-muted-foreground">
        {recording ? (
          <span
            role="timer"
            aria-label={`Recording elapsed ${formatted}`}
            className="s02-pop-in font-dotmatrix text-rx-rose tabular-nums"
          >
            {formatted}
          </span>
        ) : (
          label
        )}
      </span>
      {recording ? (
        <span aria-hidden className="s02-breathe size-2 shrink-0 rounded-full bg-rx-rose motion-reduce:animate-none" />
      ) : null}
    </span>
  )
}

export { MicButtonPress }
