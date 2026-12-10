import * as React from "react"

import { AttachmentButton } from "@kumi/ui/attachment-button"
import { Badge } from "@kumi/ui/badge"

const POOL = ["notes.md", "photo-1.png", "photo-2.png", "brief.pdf", "tokens.json"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function AttachmentButtonDemo() {
  const [names, setNames] = React.useState<string[]>(["notes.md"])
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setNames((current) =>
        current.length >= POOL.length ? [POOL[0] as string] : [...current, POOL[current.length] as string],
      )
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="grid w-full max-w-lg gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <div className="flex flex-wrap items-center gap-2">
        <AttachmentButton
          count={names.length}
          maxCount={5}
          onAttach={() =>
            setNames((current) =>
              current.length >= POOL.length ? current : [...current, POOL[current.length] as string],
            )
          }
        />
        <AttachmentButton label="Images" variant="quiet" count={0} onAttach={() => {}} />
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Attached
          <Badge variant="secondary" className="font-dotmatrix">
            {names.length}/5
          </Badge>
        </span>
      </div>
      <ul className="grid gap-1" aria-label="Attached files">
        {names.map((name) => (
          <li
            key={name}
            className="s02-pop-in flex items-center justify-between gap-2 rounded-lg border border-border/35 bg-card px-3 py-1.5 text-xs font-normal text-foreground"
          >
            <span className="font-dotmatrix">{name}</span>
          </li>
        ))}
        {names.length === 0 ? <li className="text-xs font-normal text-muted-foreground">No files attached yet.</li> : null}
      </ul>
      <p className="text-xs font-normal text-muted-foreground">
        The badge counts up as files land and turns rose at the 5-file limit, where the button disables.
      </p>
    </div>
  )
}
