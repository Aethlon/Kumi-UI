import * as React from "react"

import { Button } from "@kumi/ui/button"

import { UploadQueue, type UploadQueueItem } from "@kumi/ui/upload-queue"

const INITIAL: UploadQueueItem[] = [
  { id: "a1", name: "release-notes.pdf", size: 2_400_000, progress: 38, status: "uploading" },
  { id: "a2", name: "hero-banner.png", size: 840_000, progress: 0, status: "queued" },
  { id: "a3", name: "changelog.md", size: 12_000, progress: 0, status: "queued" },
]

let counter = 4

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function UploadQueueExample() {
  const [items, setItems] = React.useState<UploadQueueItem[]>(INITIAL)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setItems((current) => {
        const activeIndex = current.findIndex((item) => item.status === "uploading")
        const next = current.map((item, index) => {
          if (index !== activeIndex) return item
          const progress = Math.min(100, (item.progress ?? 0) + 9)
          return { ...item, progress, status: progress >= 100 ? ("complete" as const) : ("uploading" as const) }
        })
        if (activeIndex === -1 || (next[activeIndex]?.progress ?? 0) >= 100) {
          const queuedIndex = next.findIndex((item) => item.status === "queued")
          if (queuedIndex >= 0) {
            next[queuedIndex] = { ...next[queuedIndex], status: "uploading" }
          }
        }
        return next
      })
    }, 180)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  function addFile() {
    const id = `a${counter}`
    counter += 1
    setItems((current) => [
      ...current,
      {
        id,
        name: `asset-${id}.zip`,
        size: 5_200_000,
        progress: 0,
        status: current.some((item) => item.status === "uploading") ? "queued" : "uploading",
      },
    ])
  }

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
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="outline" onClick={addFile} className="min-h-11 sm:min-h-8">
          Add a file
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="min-h-11 sm:min-h-8"
          onClick={() => {
            setItems(INITIAL)
            setStopped(false)
          }}
        >
          Reset queue
        </Button>
        <span key={doneCount} className="s02-pop-in inline-block font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none">
          {doneCount}/{items.length} COMPLETE
        </span>
      </div>
      <p className="text-xs font-normal text-muted-foreground">
        Hold a row to reveal its actions; the buttons themselves always stay reachable.
      </p>
    </div>
  )
}

export default UploadQueueExample
