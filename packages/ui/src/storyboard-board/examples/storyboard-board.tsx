import { useState } from "react"

import { StoryboardBoard, type StoryboardShot } from "@kumi/ui/storyboard-board"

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
  const [shots, setShots] = useState<StoryboardShot[]>(INITIAL)
  const [selectedId, setSelectedId] = useState<string | null>("shot-1")

  return (
    <div className="w-full min-w-0">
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
