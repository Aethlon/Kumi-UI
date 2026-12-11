import * as React from "react"

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassMinusIcon as MagnifyingGlassMinus,
  MagnifyingGlassPlusIcon as MagnifyingGlassPlus,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { imagePreviewVariants } from "./image-preview.variants"
import type { ImagePreviewItem, ImagePreviewProps } from "./image-preview.types"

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

function ImagePreview({
  images = [],
  label = "Image preview",
  defaultIndex = 0,
  index,
  onIndexChange,
  showCaption = true,
  showCounter = true,
  zoomable = true,
  aspect = "video",
  tone = "default",
  className,
  ...props
}: ImagePreviewProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [internalIndex, setInternalIndex] = React.useState(defaultIndex)
  const [zoomed, setZoomed] = React.useState(false)
  const safeIndex =
    images.length > 0
      ? Math.min(Math.max((index ?? internalIndex) % images.length, 0), images.length - 1)
      : 0
  const current: ImagePreviewItem | undefined = images[safeIndex]

  const go = React.useCallback(
    (next: number) => {
      if (images.length === 0) return
      const wrapped = ((next % images.length) + images.length) % images.length
      if (index === undefined) setInternalIndex(wrapped)
      setZoomed(false)
      const image = images[wrapped]
      if (image) onIndexChange?.(wrapped, image)
    },
    [images, index, onIndexChange],
  )

  return (
    <div
      data-slot="image-preview"
      role="region"
      aria-roledescription="image preview"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault()
          go(safeIndex + 1)
        } else if (event.key === "ArrowLeft") {
          event.preventDefault()
          go(safeIndex - 1)
        } else if (zoomable && (event.key === "+" || event.key === "=")) {
          event.preventDefault()
          setZoomed(true)
        } else if (zoomable && event.key === "-") {
          event.preventDefault()
          setZoomed(false)
        } else if (zoomable && event.key === "0") {
          event.preventDefault()
          setZoomed(false)
        }
      }}
      className={cn(imagePreviewVariants({ tone, aspect }), className)}
      {...props}
    >
      <div
        data-slot="image-preview-media"
        data-zoomed={zoomed || undefined}
        className="relative w-full min-w-0 overflow-hidden rounded-lg border border-border/35 bg-muted"
      >
        {current ? (
          <img
            key={current.id ?? current.src}
            src={current.src}
            alt={current.alt}
            onClick={() => {
              if (zoomable) setZoomed((value) => !value)
            }}
            style={{ transform: zoomed ? "scale(1.6)" : "scale(1)" }}
            className={cn(
              "size-full object-cover",
              zoomed ? "cursor-zoom-out" : zoomable ? "cursor-zoom-in" : undefined,
              !reducedMotion &&
                "transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
            )}
          />
        ) : (
          <div className="flex aspect-video w-full items-center justify-center px-4 text-center text-sm font-normal text-muted-foreground">
            No image to preview
          </div>
        )}
      </div>

      {showCaption && current?.caption ? (
        <div className="flex min-w-0 items-start justify-between gap-3 px-0.5">
          <p
            key={current.id ?? current.src}
            className="s02-overlay-in min-w-0 text-sm font-normal text-foreground motion-reduce:animate-none"
          >
            {current.caption}
          </p>
          {current.meta ? (
            <Badge variant="outline" className="shrink-0 font-dotmatrix">
              {current.meta}
            </Badge>
          ) : null}
        </div>
      ) : null}

      {images.length > 1 ? (
        <div className="flex min-w-0 flex-wrap items-center gap-1.5 px-0.5">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Previous image"
            onClick={() => go(safeIndex - 1)}
            className="min-h-11 min-w-11 shrink-0 active:scale-[0.98] motion-reduce:active:scale-100"
          >
            <ChevronLeftIcon />
          </Button>
          <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-1">
            {images.map((image, dotIndex) => (
              <Button
                key={image.id ?? image.src}
                variant="ghost"
                size="icon-xs"
                aria-label={`Go to image ${dotIndex + 1}`}
                aria-current={dotIndex === safeIndex ? "true" : undefined}
                onClick={() => go(dotIndex)}
                className="min-h-11 min-w-11 shrink-0 active:scale-[0.98] motion-reduce:active:scale-100"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                    dotIndex === safeIndex ? "bg-foreground" : "bg-muted-foreground/50",
                  )}
                />
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Next image"
            onClick={() => go(safeIndex + 1)}
            className="min-h-11 min-w-11 shrink-0 active:scale-[0.98] motion-reduce:active:scale-100"
          >
            <ChevronRightIcon />
          </Button>
          {zoomable ? (
            <Button
              variant="outline"
              size="sm"
              aria-pressed={zoomed}
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              onClick={() => setZoomed((value) => !value)}
              className="ml-1 min-h-11 shrink-0 active:scale-[0.98] motion-reduce:active:scale-100"
            >
              {zoomed ? (
                <MagnifyingGlassMinus size={16} weight="light" />
              ) : (
                <MagnifyingGlassPlus size={16} weight="light" />
              )}
              <span className="hidden sm:inline">{zoomed ? "Zoom out" : "Zoom in"}</span>
            </Button>
          ) : null}
          {showCounter ? (
            <span
              key={safeIndex}
              className="s02-pop-in ml-auto inline-block shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
            >
              {safeIndex + 1} / {images.length}
            </span>
          ) : null}
        </div>
      ) : zoomable && current ? (
        <div className="flex items-center justify-between gap-2 px-0.5">
          <Button
            variant="outline"
            size="sm"
            aria-pressed={zoomed}
            aria-label={zoomed ? "Zoom out" : "Zoom in"}
            onClick={() => setZoomed((value) => !value)}
            className="min-h-11 active:scale-[0.98] motion-reduce:active:scale-100"
          >
            {zoomed ? (
              <MagnifyingGlassMinus size={16} weight="light" />
            ) : (
              <MagnifyingGlassPlus size={16} weight="light" />
            )}
            <span className="hidden sm:inline">{zoomed ? "Zoom out" : "Zoom in"}</span>
          </Button>
          {showCounter ? (
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">1 / 1</span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { ImagePreview }
