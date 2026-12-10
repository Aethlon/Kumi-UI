import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ThreadDivider, type ThreadDividerPerson } from "@kumi/ui/thread-divider"

const PEOPLE: ThreadDividerPerson[] = [
  { name: "Miko Tanaka", tone: "sky" },
  { name: "Keropunk", tone: "emerald" },
  { name: "Yuki Oni", tone: "rose" },
  { name: "Ada Lovelace", tone: "amber" },
  { name: "Grace Hopper", tone: "violet" },
]

export default function ThreadDividerExample() {
  const [replies, setReplies] = React.useState(4)
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Thread divider options">
        <Button type="button" size="sm" variant="secondary" className="min-h-9 sm:min-h-7" onClick={() => setReplies((r) => r + 1)}>
          Add reply
        </Button>
        <Button type="button" size="sm" variant="secondary" aria-pressed={open} className="min-h-9 sm:min-h-7" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Open"}
        </Button>
      </div>
      <ThreadDivider
        label="Launch plan"
        replyCount={replies}
        participants={PEOPLE}
        lastActive="2M AGO"
        openLabel={open ? "Close" : "Open"}
        onOpen={() => setOpen((o) => !o)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {open ? "Thread open" : "Thread closed"} - {replies} replies
      </p>
    </div>
  )
}
