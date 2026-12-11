import * as React from "react"

import { UploadQueue, type UploadQueueItem } from "@kumi/ui/upload-queue"

/* Four deterministic snapshots of the queue advancing; 4 × 650ms ≈ one
   calm 2.6s loop of the primary state change, then it restarts. */
const STAGES: UploadQueueItem[][] = [
  [
    { id: "a1", name: "release-notes.pdf", size: 2_400_000, progress: 38, status: "uploading" },
    { id: "a2", name: "hero-banner.png", size: 840_000, progress: 0, status: "queued" },
    { id: "a3", name: "changelog.md", size: 12_000, progress: 0, status: "queued" },
  ],
  [
    { id: "a1", name: "release-notes.pdf", size: 2_400_000, progress: 100, status: "complete" },
    { id: "a2", name: "hero-banner.png", size: 840_000, progress: 46, status: "uploading" },
    { id: "a3", name: "changelog.md", size: 12_000, progress: 0, status: "queued" },
  ],
  [
    { id: "a1", name: "release-notes.pdf", size: 2_400_000, progress: 100, status: "complete" },
    { id: "a2", name: "hero-banner.png", size: 840_000, progress: 100, status: "complete" },
    { id: "a3", name: "changelog.md", size: 12_000, progress: 72, status: "uploading" },
  ],
  [
    { id: "a1", name: "release-notes.pdf", size: 2_400_000, progress: 100, status: "complete" },
    { id: "a2", name: "hero-banner.png", size: 840_000, progress: 100, status: "complete" },
    { id: "a3", name: "changelog.md", size: 12_000, progress: 100, status: "complete" },
  ],
]
const STEP_MS = 650

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function UploadQueueExample() {
  const [stage, setStage] = React.useState(0)
  /* Once the user acts on a row the demo hands over permanently and the
     queue becomes their own list instead of the loop's snapshot. */
  const [override, setOverride] = React.useState<UploadQueueItem[] | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  const items = override ?? STAGES[stage] ?? []
  const setItems = React.useCallback(
    (updater: UploadQueueItem[] | ((current: UploadQueueItem[]) => UploadQueueItem[])) => {
      setOverride((current) => {
        const base = current ?? STAGES[stage] ?? []
        return typeof updater === "function" ? updater(base) : updater
      })
      setStopped(true)
    },
    [stage],
  )

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setStage((current) => (current + 1) % STAGES.length)
    }, STEP_MS)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  const doneCount = items.filter((item) => item.status === "complete").length

  return (
    <div
      className="grid w-full max-w-md gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <UploadQueue
        items={items}
        onRemove={(item) => setItems((current) => current.filter((entry) => entry.id !== item.id))}
        onCancel={(item) =>
          setItems((current) =>
            current.map((entry) => (entry.id === item.id ? { ...entry, status: "paused" as const } : entry)),
          )
        }
        onRetry={(item) =>
          setItems((current) =>
            current.map((entry) =>
              entry.id === item.id
                ? { ...entry, status: "uploading" as const, error: undefined }
                : entry.status === "uploading"
                  ? { ...entry, status: "paused" as const }
                  : entry,
            ),
          )
        }
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span key={doneCount} className="s02-pop-in inline-block motion-reduce:animate-none">
          {doneCount}/{items.length} COMPLETE
        </span>
      </p>
      <p className="text-xs font-normal text-muted-foreground">
        Files finish one after another on their own; hold a row to reveal its actions, and the buttons always stay
        reachable.
      </p>
    </div>
  )
}

export default UploadQueueExample
