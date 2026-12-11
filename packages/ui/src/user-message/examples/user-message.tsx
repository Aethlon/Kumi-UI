import * as React from "react"

import { UserMessage, type UserMessageStatus } from "@kumi/ui/user-message"

/* Living example: delivery advances sending → sent → delivered → read on a
   calm 2.6s loop; hover/focus pauses it, any interaction hands over
   permanently, timers clean up on unmount, reduced motion pins sending. */
const SEQUENCE: UserMessageStatus[] = ["sending", "sent", "delivered", "read"]
const LABELS: Record<UserMessageStatus, string> = {
  sending: "Sending",
  sent: "Sent",
  delivered: "Delivered",
  read: "Read",
}

export default function UserMessageExample() {
  const [status, setStatus] = React.useState<UserMessageStatus>("sending")
  const [tick, setTick] = React.useState(0)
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
    const timer = window.setInterval(() => setTick((value) => (value + 1) % SEQUENCE.length), 2600)
    return () => window.clearInterval(timer)
  }, [loopActive])

  React.useEffect(() => {
    if (loopActive) setStatus(SEQUENCE[tick % SEQUENCE.length] as UserMessageStatus)
  }, [loopActive, tick])

  return (
    <div
      data-example="user-message"
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex w-full min-w-0 max-w-md flex-col gap-3"
    >
      <UserMessage time="08:42" status={status} meta={<span>· 2 replies</span>}>
        Ship the top 10 to the console.
      </UserMessage>
      <span aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        status: {LABELS[status].toLowerCase()}
      </span>
    </div>
  )
}
