import * as React from "react"

import {
  ConversationSettings,
  type ConversationVisibility,
  type MessageRetention,
} from "@kumi/ui/conversation-settings"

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
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

interface Phase {
  pinned: boolean
  starred: boolean
  muted: boolean
}

const PHASES: Phase[] = [
  { pinned: false, starred: true, muted: false },
  { pinned: true, starred: true, muted: false },
  { pinned: true, starred: true, muted: true },
  { pinned: false, starred: false, muted: false },
]

export default function ConversationSettingsExample() {
  const [pinned, setPinned] = React.useState(false)
  const [starred, setStarred] = React.useState(true)
  const [muted, setMuted] = React.useState(false)
  const [archived, setArchived] = React.useState(false)
  const [visibility, setVisibility] = React.useState<ConversationVisibility>("private")
  const [retention, setRetention] = React.useState<MessageRetention>("forever")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % PHASES.length
    const next = PHASES[indexRef.current]
    setPinned(next.pinned)
    setStarred(next.starred)
    setMuted(next.muted)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm flex-col gap-4">
      <ConversationSettings
        pinned={pinned}
        onPinnedChange={(value) => {
          loop.handOver()
          setPinned(value)
        }}
        starred={starred}
        onStarredChange={(value) => {
          loop.handOver()
          setStarred(value)
        }}
        muted={muted}
        onMutedChange={(value) => {
          loop.handOver()
          setMuted(value)
        }}
        archived={archived}
        onArchivedChange={(value) => {
          loop.handOver()
          setArchived(value)
        }}
        visibility={visibility}
        onVisibilityChange={(value) => {
          loop.handOver()
          setVisibility(value)
        }}
        retention={retention}
        onRetentionChange={(value) => {
          loop.handOver()
          setRetention(value)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {visibility} - keeps messages {retention === "forever" ? "forever" : retention.replace("days", " days")}
      </p>
    </div>
  )
}
