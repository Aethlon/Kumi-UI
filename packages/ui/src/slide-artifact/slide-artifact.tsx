import * as React from "react"

import { Artifact } from "../artifact/artifact"
import { Button } from "../button/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface Slide {
  title: string
  body: string
}

function SlideArtifact({
  title,
  slides,
  activeIndex,
  defaultActiveIndex = 0,
  onActiveIndexChange,
  className,
}: {
  title: string
  slides: Slide[]
  /** Controlled active slide index. Pair with `onActiveIndexChange`. */
  activeIndex?: number
  /** Initial active slide when uncontrolled. */
  defaultActiveIndex?: number
  /** Called with the next clamped index whenever Prev/Next is used. */
  onActiveIndexChange?: (index: number) => void
  className?: string
}) {
  const [internalIndex, setInternalIndex] = React.useState(defaultActiveIndex)
  const index = activeIndex ?? internalIndex
  const safe = Math.min(Math.max(0, index), Math.max(0, slides.length - 1))
  const slide = slides[safe]

  function goTo(next: number) {
    const clamped = Math.min(Math.max(0, next), Math.max(0, slides.length - 1))
    if (activeIndex === undefined) setInternalIndex(clamped)
    onActiveIndexChange?.(clamped)
  }

  return (
    <Artifact
      title={title}
      version={slides.length > 0 ? `${safe + 1} / ${slides.length}` : undefined}
      footer="GENERATIVE SLIDE DECK"
      className={className}
    >
      <div
        key={safe}
        data-slot="slide-artifact-panel"
        className="s02-list-in flex min-h-40 min-w-0 flex-col justify-center gap-2 rounded-xl bg-muted/30 p-6 text-center"
      >
        <p className="text-lg font-semibold tracking-tight text-foreground">{slide?.title ?? "No slides"}</p>
        <p className="mx-auto max-w-sm text-sm font-normal text-muted-foreground">{slide?.body}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-3">
        <Button
          variant="ghost"
          size="sm"
          data-slot="slide-artifact-prev"
          disabled={safe <= 0}
          onClick={() => goTo(safe - 1)}
        >
          <ChevronLeftIcon />
          Prev
        </Button>
        <span className="flex gap-1.5" aria-hidden>
          {slides.map((_, dot) => (
            <span
              key={dot}
              className={cn(
                "size-1.5 rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                dot === safe ? "bg-brand motion-safe:scale-125" : "bg-muted-foreground/40",
              )}
            />
          ))}
        </span>
        <Button
          variant="ghost"
          size="sm"
          data-slot="slide-artifact-next"
          disabled={safe >= slides.length - 1}
          onClick={() => goTo(safe + 1)}
        >
          Next
          <ChevronRightIcon />
        </Button>
      </div>
    </Artifact>
  )
}

export { SlideArtifact }
export type { Slide }
