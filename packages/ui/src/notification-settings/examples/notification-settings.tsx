import * as React from "react"

import { NotificationSettings, type NotificationLevel } from "@kumi/ui/notification-settings"

/* Living preview: cycle the level radio on a calm 2.6s beat, pause on
   hover/focus, hand over permanently on first interaction, static under
   prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const LEVELS: NotificationLevel[] = ["all", "mentions", "none"]

export default function NotificationSettingsExample() {
  const [level, setLevel] = React.useState<NotificationLevel>("mentions")
  const [sound, setSound] = React.useState(true)
  const [previews, setPreviews] = React.useState(true)
  const [badgeCounts, setBadgeCounts] = React.useState(false)
  const [desktop, setDesktop] = React.useState(true)
  const loop = useLivingLoop(() =>
    setLevel((current) => {
      const index = LEVELS.indexOf(current)
      return LEVELS[(index + 1) % LEVELS.length] ?? "all"
    }),
  )

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-4">
      <NotificationSettings
        level={level}
        onLevelChange={setLevel}
        sound={sound}
        onSoundChange={setSound}
        previews={previews}
        onPreviewsChange={setPreviews}
        badgeCounts={badgeCounts}
        onBadgeCountsChange={setBadgeCounts}
        desktop={desktop}
        onDesktopChange={setDesktop}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Level {level} - {sound ? "sound on" : "sound off"}
      </p>
    </div>
  )
}
