import * as React from "react"

import { FullComposer, type FullComposerPayload } from "@kumi/ui/full-composer"
import type { AgentMode } from "@kumi/ui/agent-mode-selector"
import type { Attachment } from "@kumi/ui/attachment-tray"

/* Living example: mode, attachments and the streaming state cycle through
   calm snapshots until the user interacts. Pauses on hover/focus, hands
   over permanently on first press, static under prefers-reduced-motion. */
const BRIEF: Attachment = { id: "full-1", name: "brief.md", meta: "8 KB" }
const TOKENS: Attachment = { id: "full-2", name: "tokens.json", meta: "12 KB" }

type Snapshot = { mode: AgentMode; attachments: Attachment[]; streaming: boolean }
const CYCLE: Snapshot[] = [
  { mode: "agent", attachments: [], streaming: false },
  { mode: "plan", attachments: [BRIEF], streaming: false },
  { mode: "agent", attachments: [BRIEF], streaming: true },
  { mode: "edit", attachments: [BRIEF, TOKENS], streaming: false },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function FullComposerExample() {
  const [sent, setSent] = React.useState<FullComposerPayload[]>([])
  const [step, setStep] = React.useState(0)
  const [attachments, setAttachments] = React.useState<Attachment[]>(CYCLE[0].attachments)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const current = CYCLE[step]

  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % CYCLE.length
      setStep(stepRef.current)
      setAttachments(CYCLE[stepRef.current].attachments)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on"
      }
      className="flex w-full min-w-0 max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <FullComposer
        mode={current.mode}
        streaming={current.streaming}
        attachments={attachments}
        onAttachmentsChange={setAttachments}
        onStop={() => {
          setStep(0)
          setAttachments(CYCLE[0].attachments)
        }}
        onSubmit={(p) => {
          setStopped(true)
          setSent((c) => [...c, p])
        }}
      />
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Submitted prompts">
          {sent.map((p, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
              [{p.mode} · {p.attachments.length} file{p.attachments.length === 1 ? "" : "s"}] {p.text}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
