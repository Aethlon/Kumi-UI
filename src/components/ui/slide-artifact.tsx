import * as React from "react"

import { Artifact } from "@/components/ui/artifact"
import { Button } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

interface Slide {
  title: string
  body: string
}

function SlideArtifact({
  title,
  slides,
  className,
}: {
  title: string
  slides: Slide[]
  className?: string
}) {
  const [index, setIndex] = React.useState(0)
  const safe = Math.min(Math.max(0, index), Math.max(0, slides.length - 1))
  const slide = slides[safe]

  return (
    <Artifact
      title={title}
      version={slides.length > 0 ? `${safe + 1} / ${slides.length}` : undefined}
      footer="GENERATIVE SLIDE DECK"
      className={className}
    >
      <div className="flex min-h-40 flex-col justify-center gap-2 rounded-xl bg-muted/30 p-6 text-center">
        <p className="text-lg font-semibold tracking-tight text-foreground">{slide?.title ?? "No slides"}</p>
        <p className="mx-auto max-w-sm text-sm font-normal text-muted-foreground">{slide?.body}</p>
      </div>
      <div className="flex items-center justify-between pt-3">
        <Button
          variant="ghost"
          size="sm"
          disabled={safe <= 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
        >
          <ChevronLeftIcon />
          Prev
        </Button>
        <span className="flex gap-1.5" aria-hidden>
          {slides.map((_, dot) => (
            <span
              key={dot}
              className={cn(
                "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                dot === safe ? "bg-brand" : "bg-muted-foreground/40",
              )}
            />
          ))}
        </span>
        <Button
          variant="ghost"
          size="sm"
          disabled={safe >= slides.length - 1}
          onClick={() => setIndex((i) => Math.min(slides.length - 1, i + 1))}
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
