import * as React from "react"

import { ChatSettings, type ChatDensity } from "@kumi/ui/chat-settings"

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

interface SettingsSnapshot {
  notifications: boolean
  sound: boolean
  enterToSend: boolean
  linkPreviews: boolean
  density: ChatDensity
}

/* Deterministic cycle: each step changes one primary setting from the
   defaults, then the cycle restarts from the top. */
const SNAPSHOTS: SettingsSnapshot[] = [
  { notifications: true, sound: true, enterToSend: true, linkPreviews: false, density: "comfortable" },
  { notifications: false, sound: true, enterToSend: true, linkPreviews: false, density: "comfortable" },
  { notifications: true, sound: true, enterToSend: true, linkPreviews: true, density: "comfortable" },
  { notifications: true, sound: true, enterToSend: true, linkPreviews: false, density: "compact" },
]

export default function ChatSettingsExample() {
  const [notifications, setNotifications] = React.useState(true)
  const [sound, setSound] = React.useState(true)
  const [enterToSend, setEnterToSend] = React.useState(true)
  const [linkPreviews, setLinkPreviews] = React.useState(false)
  const [density, setDensity] = React.useState<ChatDensity>("comfortable")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % SNAPSHOTS.length
    const next = SNAPSHOTS[indexRef.current]
    setNotifications(next.notifications)
    setSound(next.sound)
    setEnterToSend(next.enterToSend)
    setLinkPreviews(next.linkPreviews)
    setDensity(next.density)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm flex-col gap-4">
      <ChatSettings
        notifications={notifications}
        onNotificationsChange={setNotifications}
        sound={sound}
        onSoundChange={setSound}
        enterToSend={enterToSend}
        onEnterToSendChange={setEnterToSend}
        linkPreviews={linkPreviews}
        onLinkPreviewsChange={setLinkPreviews}
        density={density}
        onDensityChange={setDensity}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {notifications ? "Alerts on" : "Alerts off"} - {density}
      </p>
    </div>
  )
}
