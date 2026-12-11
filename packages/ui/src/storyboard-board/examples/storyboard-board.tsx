import * as React from "react"

import { StoryboardBoard, type StoryboardShot } from "@kumi/ui/storyboard-board"

/* Living preview: deterministic 2.6s autoplay of the primary state change.
   Pauses on hover/focus, hands over permanently on first interaction,
   static under prefers-reduced-motion. Timers cleaned up on unmount. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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

const INITIAL: StoryboardShot[] = [
  {
    id: "shot-1",
    title: "Establishing wide",
    description: "Harbour at dawn, kiosk lamp still burning.",
    camera: "Wide",
    duration: "0:06",
    durationSeconds: 6,
    tone: "sky",
  },
  {
    id: "shot-2",
    title: "Mara enters",
    description: "Mara crosses frame left, bag over shoulder.",
    camera: "Medium",
    duration: "0:04",
    durationSeconds: 4,
    tone: "amber",
  },
  {
    id: "shot-3",
    title: "The letter",
    description: "Close on the envelope changing hands.",
    camera: "Close-up",
    duration: "0:03",
    durationSeconds: 3,
    tone: "emerald",
  },
  {
    id: "shot-4",
    title: "Departure",
    description: "Boat pulls away; Elias stays on the quay.",
    camera: "Wide",
    duration: "0:05",
    durationSeconds: 5,
    tone: "violet",
  },
]

export default function StoryboardBoardDemo() {
  const [shots, setShots] = React.useState<StoryboardShot[]>(INITIAL)
  const [selectedId, setSelectedId] = React.useState<string | null>("shot-1")
  const loop = useLivingLoop(() => {
    setSelectedId((current) => {
      const index = shots.findIndex((shot) => shot.id === current)
      const next = shots[(index + 1) % shots.length]
      return next ? next.id : current
    })
  })

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <StoryboardBoard
        title="Scene 04 — Harbour"
        shots={shots}
        selectedId={selectedId}
        onSelectShot={(shot) => setSelectedId(shot.id)}
        onAddShot={(shot) => {
          setShots((current) => [...current, shot])
          setSelectedId(shot.id)
        }}
      />
    </div>
  )
}
