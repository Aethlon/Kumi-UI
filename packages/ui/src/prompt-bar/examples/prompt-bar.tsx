import * as React from "react"

import { AttachmentTray, type Attachment } from "@kumi/ui/attachment-tray"
import { PromptBar } from "@kumi/ui/prompt-bar"

const POOL: Attachment[] = [
  { id: "a1", name: "relay-logs.txt", meta: "42 KB" },
  { id: "a2", name: "spec.md", meta: "3 KB" },
]

const DRAFTS = [
  "Summarize the relay logs from this morning",
  "Draft a handoff note for the on-call rotation",
  "Compare the last two eval runs and flag regressions",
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

/* Living example: the prompt draft advances every 2.8s so the field, the send
   state and the counter tween along. Pauses on hover/focus, hands over for good
   on interaction, and stays static under reduced motion. */
export default function PromptBarDemo() {
  const [value, setValue] = React.useState("")
  const [sent, setSent] = React.useState<string[]>([])
  const [attachments, setAttachments] = React.useState<Attachment[]>([POOL[0]])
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
    if (reduceMotion || paused || handedOver || streaming) return
    const interval = window.setInterval(() => {
      stepRef.current += 1
      setValue(DRAFTS[stepRef.current % DRAFTS.length])
    }, 2800)
    return () => window.clearInterval(interval)
  }, [reduceMotion, paused, handedOver, streaming])

  function submit(text: string) {
    setSent((current) => [...current.slice(-2), text])
    setValue("")
    setStreaming(true)
    timer.current = window.setTimeout(() => setStreaming(false), 2400)
  }

  function stop() {
    if (timer.current) window.clearTimeout(timer.current)
    setStreaming(false)
    setSent((current) => [...current.slice(-2), "stopped"])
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
      <PromptBar
        value={value}
        onValueChange={setValue}
        onSubmit={submit}
        streaming={streaming}
        onStop={stop}
        maxLength={4000}
        attachments={
          attachments.length > 0 ? (
            <AttachmentTray
              attachments={attachments}
              onRemove={(id) =>
                setAttachments((current) => current.filter((item) => item.id !== id))
              }
            />
          ) : undefined
        }
        leftActions={
          <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
            {streaming ? "running" : "idle"}
          </span>
        }
      />
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {sent.length === 0 ? "enter to run · stop while streaming" : "last: " + sent[sent.length - 1]}
      </p>
    </div>
  )
}
