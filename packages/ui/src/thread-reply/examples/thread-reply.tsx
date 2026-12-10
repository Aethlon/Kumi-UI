import * as React from "react"

import { ThreadReply } from "@kumi/ui/thread-reply"

export default function ThreadReplyExample() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ThreadReply sender="Mira" time="09:18" avatarLabel="MI" parentAuthor="You" parentText="Can we ship at noon?"
        message="Yes — final draft is in the shared folder."
        replyCount={2} expanded={open} onExpandedChange={setOpen}>
        <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground">Confirmed, uploading now.</p>
        <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground">08:44 build is green.</p>
      </ThreadReply>
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">{open ? "nested open" : "nested closed"}</span>
    </div>
  )
}
