import * as React from "react"

import { ChannelDivider } from "@kumi/ui/channel-divider"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const UNREAD_CYCLE = [2, 5, 0] as const

export default function ChannelDividerExample() {
  const [joined, setJoined] = React.useState(false)
  const [unread, setUnread] = React.useState<number>(UNREAD_CYCLE[0])
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % UNREAD_CYCLE.length
    setUnread(UNREAD_CYCLE[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-4">
      <ChannelDivider
        label="design-crit"
        topic="Daily crits at 10:00"
        memberCount={48}
        unreadCount={unread}
        actionLabel={joined ? "Joined" : "Join"}
        onAction={() => {
          loop.handOver()
          setJoined((j) => !j)
          setUnread(0)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {joined ? "Joined" : "Not joined"} - {unread} unread
      </p>
    </div>
  )
}
