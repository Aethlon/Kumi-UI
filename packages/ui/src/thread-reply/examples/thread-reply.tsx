import * as React from "react"

import { ThreadReply } from "@kumi/ui/thread-reply"

/* Living example: the nested replies open and close on a calm 2.6s loop;
   hover/focus pauses it, any interaction hands over permanently, timers
   clean up on unmount, and reduced motion pins the open state. */
export default function ThreadReplyExample() {
  const [open, setOpen] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  const loopActive = !paused && !handedOver && !reduced

  React.useEffect(() => {
    if (!loopActive) return
    const timer = window.setInterval(() => setOpen((value) => !value), 2600)
    return () => window.clearInterval(timer)
  }, [loopActive])

  return (
    <div
      data-example="thread-reply"
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <ThreadReply
        sender="Mira"
        time="09:18"
        avatarLabel="MI"
        parentAuthor="You"
        parentText="Can we ship at noon?"
        message="Yes — final draft is in the shared folder."
        replyCount={2}
        expanded={open}
        onExpandedChange={setOpen}
      >
        <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground">Confirmed, uploading now.</p>
        <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground">08:44 build is green.</p>
      </ThreadReply>
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        {open ? "nested open" : "nested closed"}
      </span>
    </div>
  )
}
