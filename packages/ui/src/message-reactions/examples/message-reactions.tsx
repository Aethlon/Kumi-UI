import * as React from "react"

import { MessageReactions } from "@kumi/ui/message-reactions"
import type { MessageReaction } from "@kumi/ui/message-reactions"

const INITIAL: MessageReaction[] = [
  { id: "like", emoji: "\u{1F44D}", label: "thumbs up", count: 3 },
  { id: "heart", emoji: "\u2764\uFE0F", label: "heart", count: 1, active: true },
  { id: "celebrate", emoji: "\u{1F389}", label: "celebrate", count: 2 },
]

export function MessageReactionsExample() {
  const [reactions, setReactions] = React.useState(INITIAL)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">Release notes are published.</p>
      </div>
      <MessageReactions
        reactions={reactions}
        onToggle={(reaction, nextActive) =>
          setReactions((previous) =>
            previous.map((entry) =>
              entry.id === reaction.id
                ? { ...entry, active: nextActive, count: Math.max(0, entry.count + (nextActive ? 1 : -1)) }
                : entry
            )
          )
        }
      />
    </div>
  )
}

export default MessageReactionsExample
