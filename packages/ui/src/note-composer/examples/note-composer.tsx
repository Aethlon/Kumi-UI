import * as React from "react"

import { NoteComposer, type NoteComposerPayload } from "@kumi/ui/note-composer"

const FRAMES: { text: string; visibility: "internal" | "team" }[] = [
  { text: "Draft the handoff note for on-call", visibility: "internal" },
  { text: "The flaky eval needs a second pair of eyes", visibility: "team" },
  { text: "Flag INC-204 in the incident channel", visibility: "team" },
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

/* Living example: the note draft and its visibility choice advance every
   2.8s, so the footer indicator and its printed audience line tween together.
   Pauses on hover/focus, hands over for good on interaction, and stays static
   under reduced motion. */
export default function NoteComposerExample() {
  const [notes, setNotes] = React.useState<NoteComposerPayload[]>([])
  const [frame, setFrame] = React.useState(0)
  const [text, setText] = React.useState(FRAMES[0].text)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const stepRef = React.useRef(0)
  const current = FRAMES[frame % FRAMES.length]

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % FRAMES.length
      setFrame(stepRef.current)
      setText(FRAMES[stepRef.current].text)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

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
      className="flex w-full min-w-0 max-w-md flex-col gap-3"
    >
      <NoteComposer
        key={frame}
        value={text}
        onValueChange={setText}
        defaultVisibility={current.visibility}
        onSubmit={(note) => setNotes((currentNotes) => [...currentNotes, note])}
      />
      {notes.length ? (
        <ul className="flex flex-col gap-1" aria-label="Saved notes">
          {notes.map((note, index) => (
            <li
              key={`${index}-${note.text}`}
              className="s02-pop-in truncate font-dotmatrix text-[0.7rem] text-muted-foreground"
            >
              [{note.visibility}] {note.text}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
