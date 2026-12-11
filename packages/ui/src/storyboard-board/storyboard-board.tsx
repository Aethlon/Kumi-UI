import * as React from "react"
import {
  ArrowRightIcon as ArrowRight,
  FilmStripIcon as FilmStrip,
  PlusIcon as Plus,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import {
  storyboardBoardVariants,
  storyboardPanelVariants,
  type StoryboardBoardVariantProps,
} from "./storyboard-board.variants"
import type { StoryboardBoardProps, StoryboardShot, StoryboardShotTone } from "./storyboard-board.types"

const TONE_FRAME: Record<StoryboardShotTone, string> = {
  sky: "bg-rx-sky/25 text-rx-sky",
  emerald: "bg-rx-emerald/25 text-rx-emerald",
  amber: "bg-rx-amber/25 text-rx-amber",
  violet: "bg-rx-violet/25 text-rx-violet",
  plain: "bg-accent text-muted-foreground",
}

function formatRuntime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}

function StoryboardBoard({
  title = "Storyboard",
  shots,
  defaultShots = [],
  onShotsChange,
  selectedId,
  defaultSelectedId = null,
  onSelectShot,
  onAddShot,
  hideAddShot = false,
  className,
  variant,
  size: density,
  ...props
}: StoryboardBoardProps & StoryboardBoardVariantProps) {
  const [internalShots, setInternalShots] = React.useState<StoryboardShot[]>(defaultShots)
  const [internalSelected, setInternalSelected] = React.useState<string | null>(defaultSelectedId)
  const idRef = React.useRef(0)

  const currentShots = shots ?? internalShots
  const currentSelected = selectedId !== undefined ? selectedId : internalSelected
  const totalSeconds = currentShots.reduce((sum, shot) => sum + (shot.durationSeconds ?? 0), 0)

  function select(shot: StoryboardShot) {
    if (selectedId === undefined) setInternalSelected(shot.id)
    onSelectShot?.(shot)
  }

  function addShot() {
    idRef.current += 1
    const next: StoryboardShot = {
      id: `shot-${Date.now()}-${idRef.current}`,
      title: `Shot ${currentShots.length + 1}`,
      description: "New frame — sketch the action.",
      camera: "Wide",
      duration: "0:04",
      durationSeconds: 4,
      tone: "plain",
    }
    if (shots === undefined) {
      const updated = [...currentShots, next]
      setInternalShots(updated)
      onShotsChange?.(updated)
    }
    onAddShot?.(next)
  }

  return (
    <section
      data-slot="storyboard-board"
      aria-label={title}
      className={cn(storyboardBoardVariants({ variant, size: density }), className)}
      {...props}
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground">
            <FilmStrip size={16} weight="light" aria-hidden />
          </span>
          <span className="truncate text-sm font-normal text-foreground">{title}</span>
        </span>
        <span aria-live="polite" className="flex items-center gap-1.5">
          <Badge variant="outline" className="font-dotmatrix">
            {currentShots.length} {currentShots.length === 1 ? "SHOT" : "SHOTS"}
          </Badge>
          {totalSeconds > 0 ? (
            <Badge variant="outline" className="font-dotmatrix">
              {formatRuntime(totalSeconds)}
            </Badge>
          ) : null}
        </span>
      </header>

      <div
        data-slot="storyboard-board-track"
        className="s02-list-in mt-3 flex snap-x snap-mandatory items-stretch gap-2 overflow-x-auto overscroll-contain pb-2"
      >
        {currentShots.map((shot, index) => {
          const selected = currentSelected === shot.id
          const tone = shot.tone ?? "plain"
          return (
            <React.Fragment key={shot.id}>
              <button
                type="button"
                data-slot="storyboard-panel"
                data-shot-id={shot.id}
                aria-pressed={selected}
                aria-label={`Shot ${index + 1}: ${shot.title}`}
                onClick={() => select(shot)}
                className={cn(storyboardPanelVariants({ selected }))}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative block aspect-[4/3] w-full overflow-hidden rounded-lg border border-border/35",
                    TONE_FRAME[tone],
                  )}
                >
                  <span className="absolute top-[18%] right-[16%] size-[22%] rounded-full bg-current opacity-70" />
                  <span className="absolute right-0 bottom-0 left-0 h-[42%] bg-accent" />
                  <span className="absolute top-2 left-2 rounded-md bg-background px-1.5 py-0.5 font-dotmatrix text-[0.625rem] text-foreground shadow-[var(--shadow-surface)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {shot.camera ? (
                    <span className="absolute right-2 bottom-2 rounded-md bg-background px-1.5 py-0.5 font-dotmatrix text-[0.625rem] text-muted-foreground">
                      {shot.camera.toUpperCase()}
                    </span>
                  ) : null}
                </span>
                <span className="mt-2 block truncate text-sm font-normal text-foreground">
                  {shot.title}
                </span>
                {shot.description ? (
                  <span className="mt-0.5 line-clamp-2 block text-xs font-normal text-muted-foreground">
                    {shot.description}
                  </span>
                ) : null}
                {shot.duration ? (
                  <span className="mt-1.5 block font-dotmatrix text-[0.625rem] text-muted-foreground">
                    {shot.duration}
                  </span>
                ) : null}
              </button>
              {index < currentShots.length - 1 ? (
                <span aria-hidden="true" className="flex shrink-0 items-center text-muted-foreground">
                  <ArrowRight size={16} weight="light" />
                </span>
              ) : null}
            </React.Fragment>
          )
        })}

        {currentShots.length === 0 ? (
          <p className="py-6 text-sm font-normal text-muted-foreground">
            No shots yet — add the first frame.
          </p>
        ) : null}

        {!hideAddShot ? (
          <button
            type="button"
            data-slot="storyboard-add-shot"
            onClick={addShot}
            className="flex min-h-11 w-40 shrink-0 snap-start flex-col items-center justify-center gap-1.5 self-stretch rounded-xl border border-dashed border-border/60 bg-transparent px-3 py-6 text-muted-foreground transition-[border-color,color,background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:border-brand hover:bg-brand/5 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transform-none motion-reduce:active:scale-100 sm:w-44"
          >
            <Plus size={20} weight="light" aria-hidden />
            <span className="text-sm font-normal">Add shot</span>
            <span className="font-dotmatrix text-[0.625rem]">NEW FRAME</span>
          </button>
        ) : null}
      </div>
    </section>
  )
}

export { StoryboardBoard }
