import * as React from "react"

import { TypingBubble } from "@kumi/ui/typing-bubble"

const PEOPLE = [
  { sender: "Mira", avatarLabel: "MI" },
  { sender: "Jonas", avatarLabel: "JO" },
  { sender: "Ops bot", avatarLabel: "OP" },
]
const LOOP_MS = 2600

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

/* Living example: the typer changes on a calm 2.6s loop; hover/focus pauses
   it, and any click or key press hands the demo over to the user for good.
   Reduced motion pins the first typer with no loop and static dots. */
export default function TypingBubbleExample() {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const loopActive = !paused && !handedOver && !reduceMotion
  const person = PEOPLE[index % PEOPLE.length]

  React.useEffect(() => {
    if (!loopActive) return
    const timer = window.setInterval(() => setIndex((value) => value + 1), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [loopActive])

  return (
    <div
      data-example="typing-bubble"
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <TypingBubble
        key={person.sender}
        sender={person.sender}
        avatarLabel={person.avatarLabel}
        time="09:20"
        label={`${person.sender} is typing`}
        paused={paused}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setHandedOver(true)
            setIndex((value) => value + 1)
          }}
          className="min-h-11 w-fit rounded-lg border border-border/35 bg-card px-3 py-1 text-xs font-normal text-foreground outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:min-h-7"
        >
          Next typer
        </button>
        <span
          aria-live="polite"
          className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground"
        >
          {person.sender} typing
        </span>
      </div>
    </div>
  )
}
