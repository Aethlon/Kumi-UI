import * as React from "react"

import { FileComposer, type FileComposerPayload } from "@kumi/ui/file-composer"
import type { Attachment } from "@kumi/ui/attachment-tray"

/* Living example: attached files step through a calm deterministic cycle
   until the user interacts. Pauses on hover/focus, hands over permanently
   on first press, static under prefers-reduced-motion. */
const BRIEF: Attachment = { id: "f1", name: "brief.md", meta: "8 KB" }
const TOKENS: Attachment = { id: "f2", name: "tokens.json", meta: "12 KB" }
const LOGS: Attachment = { id: "f3", name: "relay-logs.txt", meta: "240 KB" }
const CYCLE: Attachment[][] = [[BRIEF], [BRIEF, TOKENS], [BRIEF, TOKENS, LOGS], [TOKENS]]

/* PromptComposer owns its text (uncontrolled here); the loop only drives
   the attached-file state. */
function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function FileComposerExample() {
  const [sent, setSent] = React.useState<FileComposerPayload[]>([])
  const [files, setFiles] = React.useState<Attachment[]>(CYCLE[0])
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % CYCLE.length
      setFiles(CYCLE[stepRef.current])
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
      <FileComposer
        files={files}
        onFilesChange={setFiles}
        onFilesDropped={(dropped) =>
          setFiles((c) => [
            ...c,
            ...dropped.map((f, i) => ({ id: `drop-${Date.now()}-${i}`, name: f.name })),
          ])
        }
        onSubmit={(p) => {
          setStopped(true)
          setSent((c) => [...c, p])
        }}
      />
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Submitted file prompts">
          {sent.map((p, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
              [{p.files.map((f) => f.name).join(", ") || "no files"}] {p.text}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
