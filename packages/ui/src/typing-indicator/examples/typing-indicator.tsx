import * as React from "react"

import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import { TypingIndicator } from "@kumi/ui/typing-indicator"

const LABELS = [
  "Planning the change",
  "Reading 3 files",
  "Writing the patch",
  "Running typecheck",
]

export default function TypingIndicatorDemo() {
  const [index, setIndex] = React.useState(0)

  React.useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((value) => (value + 1) % LABELS.length),
      2200
    )
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="flex flex-col gap-3 rounded-xl bg-card p-4 shadow-[var(--shadow-surface)]">
        <div className="flex min-h-8 items-center gap-2.5">
          <Avatar size="sm" className="rounded-lg">
            <AvatarFallback className="s02-breathe rounded-lg bg-muted font-dotmatrix text-[0.7rem] text-muted-foreground">
              AM
            </AvatarFallback>
          </Avatar>
          <TypingIndicator
            key={index}
            label={LABELS[index]}
            className="min-w-0"
          />
        </div>
        <div className="border-l border-border/40 pl-3.5">
          <TypingIndicator
            label="Agent is typing"
            showLabel={false}
            className="opacity-70"
          />
        </div>
      </div>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        label cycles every 2.2s · dots ease on a 1.15s loop
      </p>
    </div>
  )
}
