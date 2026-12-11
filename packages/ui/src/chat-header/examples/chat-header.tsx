import * as React from "react"
import {
  SearchIcon as MagnifyingGlass,
  PhoneIcon as Phone,
  VideoCameraIcon as VideoCamera,
} from "@kumi/icons"

import { ChatHeader, type ChatPresence } from "@kumi/ui/chat-header"
import { IconButton } from "@kumi/ui/icon-button"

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

const PRESENCES: ChatPresence[] = ["online", "away", "busy", "offline"]

export default function ChatHeaderExample() {
  const [presence, setPresence] = React.useState<ChatPresence>("online")
  const [last, setLast] = React.useState("")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % PRESENCES.length
    setPresence(PRESENCES[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border/35">
        <ChatHeader
          title="Design ops"
          subtitle="4 members"
          presence={presence}
          onBack={() => setLast("Back tapped")}
          actions={
            <>
              <IconButton label="Voice call" variant="ghost" size="icon-sm" icon={<Phone size={16} weight="light" />} onClick={() => setLast("Voice call")} />
              <IconButton label="Video call" variant="ghost" size="icon-sm" icon={<VideoCamera size={16} weight="light" />} onClick={() => setLast("Video call")} />
              <IconButton label="Search in conversation" variant="ghost" size="icon-sm" icon={<MagnifyingGlass size={16} weight="light" />} onClick={() => setLast("Search")} />
            </>
          }
        />
      </div>
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {last || `presence · ${presence}`}
      </p>
    </div>
  )
}
