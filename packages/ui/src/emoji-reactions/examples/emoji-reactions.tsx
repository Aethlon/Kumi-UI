import * as React from "react"

import { EmojiReactions } from "@kumi/ui/emoji-reactions"
import type { EmojiReaction } from "@kumi/ui/emoji-reactions"

export function EmojiReactionsExample() {
  const [reactions, setReactions] = React.useState<EmojiReaction[]>([
    { id: "like", emoji: "\u{1F44D}", label: "thumbs up", count: 2 },
  ])

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">The build is green across the board.</p>
      </div>
      <EmojiReactions reactions={reactions} onChange={setReactions} />
    </div>
  )
}

export default EmojiReactionsExample
