import * as React from "react"
import { Pause, Play } from "@phosphor-icons/react"

import { useLongPress } from "@kumi/hooks"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { imageCarouselVariants } from "./image-carousel.variants"
import type { ImageCarouselItem, ImageCarouselProps } from "./image-carousel.types"

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener?.("change", update)
    return () => query.removeEventListener?.("change", update)
  }, [])
  return reduced
}

function ImageCarousel({
  images = [],
  label = "Image carousel",
  defaultIndex = 0,
  index,
  onIndexChange,
  autoplayMs = 0,
  showCaption = true,
  aspect = "video",
  tone = "default",
  className,
  ...props
}: ImageCarouselProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [internalIndex, setInternalIndex] = React.useState(defaultIndex)
  const [paused, setPaused] = React.useState(false)
  const [playing, setPlaying] = React.useState(autoplayMs > 0)
  const safeIndex =
    images.length > 0
      ? (((index ?? internalIndex) % images.length) + images.length) % images.length
      : 0
  const current: ImageCarouselItem | undefined = images[safeIndex]
  const [dragX, setDragX] = React.useState<number | null>(null)
  const [dragging, setDragging] = React.useState(false)
  const dragStart = React.useRef<{ x: number; y: number; locked: boolean } | null>(null)
  const isAutoplaying = playing && !paused && !reducedMotion && autoplayMs > 0 && !dragging

  // Hold the slide to pause/resume autoplay — a shortcut only. The visible
  // play/pause button and Shift+F10 on the region do the same thing.
  const longPress = useLongPress({
    onLongPress: () => setPlaying((value) => !value),
    disabled: autoplayMs <= 0,
  })

  const go = React.useCallback(
    (next: number) => {
      if (images.length === 0) return
      const wrapped = ((next % images.length) + images.length) % images.length
      if (index === undefined) setInternalIndex(wrapped)
      const image = images[wrapped]
      if (image) onIndexChange?.(wrapped, image)
    },
    [images, index, onIndexChange],
  )

  React.useEffect(() => {
    if (autoplayMs > 0) setPlaying(true)
  }, [autoplayMs])

  React.useEffect(() => {
    if (!isAutoplaying || images.length < 2) return
    const id = window.setInterval(() => go(safeIndex + 1), autoplayMs)
    return () => window.clearInterval(id)
    // safeIndex intentionally re-subscribes each slide so hover-pause is exact.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAutoplaying, autoplayMs, images.length, safeIndex])

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    longPress.handlers.onPointerDown(event)
    if (event.button !== 0 || images.length < 2) return
    dragStart.current = { x: event.clientX, y: event.clientY, locked: false }
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Pointer capture is best-effort; jsdom and some engines may refuse it.
    }
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    longPress.handlers.onPointerMove(event)
    const start = dragStart.current
    if (!start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (!start.locked) {
      if (Math.hypot(dx, dy) <= 8) return
      if (Math.abs(dx) <= Math.abs(dy)) {
        dragStart.current = null
        setDragging(false)
        return
      }
      start.locked = true
      setDragging(true)
    }
    setDragX(dx)
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    longPress.handlers.onPointerUp(event)
    // Threshold is 35% of the viewport when measurable, else a 84px floor.
    const width = event.currentTarget.clientWidth
    const start = dragStart.current
    const dx = dragX ?? 0
    dragStart.current = null
    setDragging(false)
    if (start?.locked && images.length > 1 && Math.abs(dx) > (width > 0 ? width * 0.35 : 84)) {
      go(safeIndex + (dx < 0 ? 1 : -1))
    }
    setDragX(null)
  }

  function handlePointerCancel(event: React.PointerEvent<HTMLDivElement>) {
    longPress.handlers.onPointerCancel(event)
    dragStart.current = null
    setDragging(false)
    setDragX(null)
  }

  const progressValue = images.length > 0 ? ((safeIndex + 1) / images.length) * 100 : 0

  return (
    <div
      data-slot="image-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        longPress.handlers.onKeyDown(event)
        if ((event.shiftKey && event.key === "F10") || event.key === "ContextMenu") {
          longPress.handlers.onClickCapture({
            preventDefault() {},
            stopPropagation() {},
          } as unknown as React.MouseEvent)
        }
        if (event.key === "ArrowRight") {
          event.preventDefault()
          go(safeIndex + 1)
        } else if (event.key === "ArrowLeft") {
          event.preventDefault()
          go(safeIndex - 1)
        } else if (event.key === "Home") {
          event.preventDefault()
          go(0)
        } else if (event.key === "End") {
          event.preventDefault()
          go(images.length - 1)
        }
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      className={cn(imageCarouselVariants({ tone, aspect }), className)}
      {...props}
    >
      {images.length === 0 ? (
        <div className="flex aspect-video w-full items-center justify-center bg-muted px-4 text-center text-sm font-normal text-muted-foreground">
          No slides in this carousel
        </div>
      ) : (
        <>
          <div
            data-slot="image-carousel-viewport"
            data-dragging={dragging || undefined}
            data-drag-x={dragX ?? undefined}
            data-holding={longPress.pressing || undefined}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onPointerLeave={longPress.handlers.onPointerLeave}
            onClickCapture={longPress.handlers.onClickCapture}
            className="relative w-full min-w-0 touch-pan-y overflow-hidden"
          >
            <div
              className={cn(
                "flex",
                !reducedMotion &&
                  dragX === null &&
                  "transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
              )}
              style={{ transform: `translateX(calc(-${safeIndex * 100}% + ${dragX ?? 0}px))` }}
            >
              {images.map((image, slideIndex) => (
                <div
                  key={image.id ?? image.src}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${slideIndex + 1} of ${images.length}`}
                  aria-hidden={slideIndex !== safeIndex}
                  inert={slideIndex !== safeIndex}
                  className="w-full shrink-0"
                >
                  <div data-slot="image-carousel-media" className="w-full overflow-hidden bg-muted">
                    <img src={image.src} alt={image.alt} className="size-full object-cover" />
                  </div>
                </div>
              ))}
            </div>
            <span
              aria-hidden
              data-slot="image-carousel-hold"
              className="absolute bottom-0 left-2 z-10 h-0.5 rounded-full bg-brand transition-[width] ease-linear motion-reduce:transition-none"
              style={{
                width: longPress.pressing ? "calc(100% - 1rem)" : "0%",
                transitionDuration: longPress.pressing ? `${longPress.threshold}ms` : "120ms",
              }}
            />
            {images.length > 1 ? (
              <>
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Previous slide"
                  onClick={() => go(safeIndex - 1)}
                  className="absolute top-1/2 left-2 min-h-11 min-w-11 -translate-y-1/2 bg-card transition-[transform,background-color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:active:scale-100 sm:min-h-0 sm:min-w-0"
                >
                  <ChevronLeftIcon />
                </Button>
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Next slide"
                  onClick={() => go(safeIndex + 1)}
                  className="absolute top-1/2 right-2 min-h-11 min-w-11 -translate-y-1/2 bg-card transition-[transform,background-color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:active:scale-100 sm:min-h-0 sm:min-w-0"
                >
                  <ChevronRightIcon />
                </Button>
              </>
            ) : null}
          </div>

          <div className="flex flex-col gap-2.5 p-3">
            <div className="flex min-w-0 items-start justify-between gap-3">
              <div className="min-w-0">
                {showCaption && current?.caption ? (
                  <p
                    key={current.id ?? safeIndex}
                    className="s02-overlay-in truncate text-sm font-normal text-foreground motion-reduce:animate-none"
                  >
                    {current.caption}
                  </p>
                ) : null}
                <span
                  key={safeIndex}
                  className="s02-pop-in inline-block font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
                >
                  {safeIndex + 1} / {images.length}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {current?.meta ? (
                  <Badge variant="outline" className="font-dotmatrix">
                    {current.meta}
                  </Badge>
                ) : null}
                {autoplayMs > 0 ? (
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    aria-pressed={playing}
                    aria-label={playing ? "Pause autoplay" : "Play autoplay"}
                    onClick={() => setPlaying((value) => !value)}
                    className="min-h-11 min-w-11 transition-[transform,background-color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:active:scale-100 sm:min-h-0 sm:min-w-0"
                  >
                    {playing ? (
                      <Pause size={16} weight="light" />
                    ) : (
                      <Play size={16} weight="light" />
                    )}
                  </Button>
                ) : null}
              </div>
            </div>

            {images.length > 1 ? (
              <div className="flex items-center gap-1" role="tablist" aria-label="Slides">
                {images.map((image, dotIndex) => (
                  <Button
                    key={image.id ?? image.src}
                    variant="ghost"
                    size="icon-xs"
                    role="tab"
                    aria-selected={dotIndex === safeIndex}
                    aria-label={`Go to slide ${dotIndex + 1}`}
                    onClick={() => go(dotIndex)}
                    className={cn(
                      "min-h-11 min-w-11 shrink-0 transition-[transform,background-color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:active:scale-100 sm:min-h-0 sm:min-w-0",
                      dotIndex === safeIndex && "bg-accent",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "rounded-full transition-[width,background-color] duration-200 ease-[var(--ease-snappy)]",
                        dotIndex === safeIndex
                          ? "h-1.5 w-4 bg-foreground"
                          : "size-1.5 bg-muted-foreground/50",
                      )}
                    />
                  </Button>
                ))}
              </div>
            ) : null}

            <Progress value={progressValue} aria-label="Carousel progress" className="w-full" />
          </div>
        </>
      )}
    </div>
  )
}

export { ImageCarousel }
