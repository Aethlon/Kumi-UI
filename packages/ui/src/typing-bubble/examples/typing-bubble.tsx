import * as React from "react"

import { TypingBubble } from "@kumi/ui/typing-bubble"

const PEOPLE = [
  { sender: "Mira", avatarLabel: "MI" },
  { sender: "Jonas", avatarLabel: "JO" },
  { sender: "Ops bot", avatarLabel: "OP" },
]

export default function TypingBubbleExample() {
  const [index, setIndex] = React.useState(0)
  const person = PEOPLE[index % PEOPLE.length]
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <TypingBubble sender={person.sender} avatarLabel={person.avatarLabel} time="09:20" />
      <button type="button" onClick={() => setIndex((n) => n + 1)}
        className="w-fit rounded-lg border border-border/35 bg-card px-2.5 py-1 text-xs font-normal text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none">
        Next typer
      </button>
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">{person.sender} typing</span>
    </div>
  )
}
