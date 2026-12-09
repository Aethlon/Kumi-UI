import * as React from "react"

import { Button } from "@kumi/ui/button"
import {
  ReactionBar,
  type ReactionBarReaction,
} from "@kumi/ui/reaction-bar"

const INITIAL: ReactionBarReaction[] = [
  { emoji: "♥", count: 8, active: true, by: ["Maya", "Jon", "Ana"] },
  { emoji: "👍", count: 12, by: ["Rin", "Sam", "Ada"] },
  { emoji: "🎉", count: 3, by: ["Noa"] },
]

export default function ReactionBarDemo() {
  const [reactions, setReactions] =
    React.useState<ReactionBarReaction[]>(INITIAL)
  const [run, setRun] = React.useState(0)

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setReactions((current) =>
        current.map((reaction, index) =>
          index === 1 ? { ...reaction, count: reaction.count + 1 } : reaction
        )
      )
    }, 2200)
    return () => window.clearTimeout(timer)
  }, [run])

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4">
      <p className="px-1 text-sm font-normal text-foreground">
        The new release is live — changelog, registry and docs are all in sync.
      </p>
      <ReactionBar
        key={run}
        reactions={reactions}
        onReactionsChange={setReactions}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setReactions(INITIAL)
            setRun((value) => value + 1)
          }}
          className="text-muted-foreground"
        >
          Reset reactions
        </Button>
        <span className="ml-auto font-dotmatrix text-[0.7rem] text-muted-foreground uppercase">
          {reactions.reduce((total, item) => total + item.count, 0)} total
        </span>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Click a pill to toggle it: the count bumps on an overshoot tween and the
        tooltip lists who reacted. A remote reaction arrives after 2.2s.
      </p>
    </div>
  )
}
