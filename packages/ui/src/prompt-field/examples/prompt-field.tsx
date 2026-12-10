import * as React from "react"

import { PromptField } from "@kumi/ui/prompt-field"

const FRAMES: { value: string; streaming: boolean }[] = [
  { value: "Summarise the relay logs from this morning", streaming: false },
  { value: "Draft a follow-up for the on-call handoff", streaming: false },
  { value: "Compare the last two eval runs\nand flag regressions", streaming: true },
  { value: "", streaming: false },
]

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

/* Living example: draft, multi-line and streaming frames advance every 2.8s.
   Pauses on hover/focus, hands over for good on interaction, static under
   reduced motion. */
export default function PromptFieldDemo() {
  const [value, setValue] = React.useState("")
  const [runs, setRuns] = React.useState<string[]>([])
  const [streaming, setStreaming] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const timer = React.useRef<number | undefined>(undefined)
  const stepRef = React.useRef(0)

  React.useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    []
  )

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const interval = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % FRAMES.length
      setValue(FRAMES[stepRef.current].value)
      setStreaming(FRAMES[stepRef.current].streaming)
    }, 2800)
    return () => window.clearInterval(interval)
  }, [reduceMotion, paused, handedOver])

  function submit(text: string) {
    setRuns((current) => [...current.slice(-2), text])
    setValue("")
    setStreaming(true)
    timer.current = window.setTimeout(() => setStreaming(false), 2000)
  }

  return (
    <div
      data-living={
        reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3"
    >
      <div className="rounded-2xl border border-border/35 bg-card p-2">
        <PromptField
          value={value}
          onValueChange={setValue}
          onSubmit={submit}
          streaming={streaming}
          maxLength={4000}
        />
      </div>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {streaming
          ? "streaming · enter is paused"
          : runs.length === 0
            ? "idle · enter runs the prompt"
            : "last run: " + runs[runs.length - 1]}
      </p>
    </div>
  )
}
