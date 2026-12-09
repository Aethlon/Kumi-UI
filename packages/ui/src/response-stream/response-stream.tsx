import * as React from "react"
import {
  ArrowClockwise,
  ArrowCounterClockwise,
  PaperPlaneTilt,
  Play,
  Square,
  Warning,
  X,
} from "@phosphor-icons/react"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { StreamingText } from "../streaming-text/streaming-text"
import { cn } from "@kumi/utils"

type ResponseStreamState = "streaming" | "stopped" | "failed" | "done"

const STATE_LABEL: Record<ResponseStreamState, string> = {
  streaming: "STREAMING",
  stopped: "STOPPED",
  failed: "FAILED",
  done: "DONE",
}

/* ResponseStream — one answer, four states. StreamingText renders the live
   segment; on Stop its visible length is committed to charIndex so Resume
   continues from exactly that character. */
function ResponseStream({
  text,
  initialState = "streaming",
  speed = 16,
  chunk = 3,
  steerPlaceholder = "Steer the answer…",
  onStateChange,
  onSteer,
  className,
}: {
  text: string
  initialState?: ResponseStreamState
  speed?: number
  chunk?: number
  steerPlaceholder?: string
  onStateChange?: (state: ResponseStreamState) => void
  onSteer?: (note: string) => void
  className?: string
}) {
  const [state, setState] = React.useState<ResponseStreamState>(initialState)
  const [charIndex, setCharIndex] = React.useState(() =>
    initialState === "done" ? text.length : 0,
  )
  const [baseIndex, setBaseIndex] = React.useState(0)
  const [runId, setRunId] = React.useState(0)
  const [liveCount, setLiveCount] = React.useState(() =>
    initialState === "done" ? text.length : 0,
  )
  const [steer, setSteer] = React.useState("")
  const [notes, setNotes] = React.useState<string[]>([])
  const textRef = React.useRef<HTMLDivElement>(null)
  const previousText = React.useRef(text)

  React.useEffect(() => {
    onStateChange?.(state)
  }, [state, onStateChange])

  /* Reset when the answer itself is swapped out. */
  React.useEffect(() => {
    if (previousText.current === text) return
    previousText.current = text
    const start = initialState === "done" ? text.length : 0
    setCharIndex(start)
    setLiveCount(start)
    setBaseIndex(0)
    setRunId((value) => value + 1)
    setState(initialState)
  }, [text, initialState])

  const measuredLength = React.useCallback(() => {
    const node = textRef.current?.querySelector('[data-slot="streaming-text"]')
    return node?.textContent?.length ?? 0
  }, [])

  /* Keep the mono counter honest while StreamingText owns the live segment. */
  React.useEffect(() => {
    if (state !== "streaming") return
    const id = window.setInterval(() => {
      setLiveCount(baseIndex + measuredLength())
    }, 250)
    return () => window.clearInterval(id)
  }, [state, baseIndex, measuredLength])

  const handleComplete = React.useCallback(() => {
    setCharIndex(text.length)
    setLiveCount(text.length)
    setState("done")
  }, [text.length])

  function stop() {
    const committed = Math.min(text.length, baseIndex + measuredLength())
    setCharIndex(committed)
    setLiveCount(committed)
    setState("stopped")
  }

  function resume() {
    setBaseIndex(charIndex)
    setLiveCount(charIndex)
    setRunId((value) => value + 1)
    setState("streaming")
  }

  function retry() {
    setCharIndex(0)
    setBaseIndex(0)
    setLiveCount(0)
    setRunId((value) => value + 1)
    setState("streaming")
  }

  function simulateDrop() {
    const committed = Math.min(text.length, baseIndex + measuredLength())
    setCharIndex(committed)
    setLiveCount(committed)
    setState("failed")
  }

  function submitSteer(event: React.FormEvent) {
    event.preventDefault()
    const note = steer.trim()
    if (!note) return
    setNotes((current) => [...current, note])
    setSteer("")
    onSteer?.(note)
  }

  const counter = state === "streaming" ? liveCount : charIndex

  return (
    <section
      data-slot="response-stream"
      data-state={state}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          Response
        </p>
        <p
          className={cn(
            "font-dotmatrix text-[0.65rem] tracking-widest tabular-nums uppercase",
            state === "failed" && "text-foreground/70 underline decoration-foreground/30 underline-offset-4",
            state === "stopped" && "text-muted-foreground",
            state === "done" && "text-foreground",
            state === "streaming" && "text-foreground",
          )}
        >
          {STATE_LABEL[state]} · {counter} / {text.length}
        </p>
      </div>

      <div
        ref={textRef}
        role="log"
        aria-live="polite"
        aria-label={`Response, ${STATE_LABEL[state].toLowerCase()}`}
        className="min-h-16 text-sm leading-relaxed font-normal whitespace-pre-wrap text-foreground"
      >
        {state === "streaming" ? (
          <>
            {text.slice(0, baseIndex)}
            <StreamingText
              key={runId}
              text={text.slice(baseIndex)}
              speed={speed}
              chunk={chunk}
              onComplete={handleComplete}
            />
          </>
        ) : (
          text.slice(0, charIndex)
        )}
        {state === "failed" ? (
          <span className="mt-2 flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
            <Warning size={14} weight="light" aria-hidden className="shrink-0 text-foreground" />
            Connection dropped — this answer is incomplete.
          </span>
        ) : null}
      </div>

      {notes.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5" aria-label="Queued steering notes">
          {notes.map((note, index) => (
            <li
              key={`${note}-${index}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 pr-1.5 text-xs font-normal text-foreground shadow-[var(--shadow-surface)]"
            >
              <span className="max-w-56 truncate">{note}</span>
              <button
                type="button"
                aria-label={`Remove steering note ${note}`}
                onClick={() => setNotes((current) => current.filter((_, i) => i !== index))}
                className="shrink-0 rounded-full p-0.5 transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <X size={11} weight="light" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        {state === "streaming" ? (
          <>
            <Button variant="secondary" size="sm" onClick={stop} className="gap-1.5">
              <Square size={13} weight="light" aria-hidden />
              Stop
            </Button>
            <Button variant="ghost" size="sm" onClick={simulateDrop} className="gap-1.5">
              Simulate drop
            </Button>
          </>
        ) : null}
        {state === "stopped" ? (
          <Button size="sm" onClick={resume} className="gap-1.5">
            <Play size={13} weight="light" aria-hidden />
            Resume
          </Button>
        ) : null}
        {state === "failed" ? (
          <Button size="sm" onClick={retry} className="gap-1.5">
            <ArrowClockwise size={14} weight="light" aria-hidden />
            Retry
          </Button>
        ) : null}
        {state === "done" ? (
          <Button variant="secondary" size="sm" onClick={retry} className="gap-1.5">
            <ArrowCounterClockwise size={14} weight="light" aria-hidden />
            Replay
          </Button>
        ) : null}
      </div>

      <form onSubmit={submitSteer} className="flex items-center gap-2">
        <Input
          value={steer}
          onChange={(event) => setSteer(event.target.value)}
          placeholder={steerPlaceholder}
          aria-label="Steer the answer"
          className="flex-1"
        />
        <Button type="submit" size="sm" disabled={steer.trim().length === 0} className="gap-1.5">
          <PaperPlaneTilt size={14} weight="light" aria-hidden />
          Queue note
        </Button>
      </form>
    </section>
  )
}

export { ResponseStream }
export type { ResponseStreamState }
