import * as React from "react"
import { CheckIcon as Check } from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { imageGridVariants } from "./image-grid.variants"
import type { ImageGridItem, ImageGridProps } from "./image-grid.types"

interface ImageGridTileProps {
  image: ImageGridItem
  isSelected: boolean
  onToggle: (image: ImageGridItem) => void
  onLongPress?: (image: ImageGridItem) => void
}

function ImageGridTile({ image, isSelected, onToggle, onLongPress }: ImageGridTileProps) {
  const longPress = useLongPress({
    onLongPress: onLongPress ? () => onLongPress(image) : undefined,
    disabled: !onLongPress,
  })

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    longPress.handlers.onKeyDown(event)
    if ((event.shiftKey && event.key === "F10") || event.key === "ContextMenu") {
      longPress.handlers.onClickCapture({
        preventDefault() {},
        stopPropagation() {},
      } as unknown as React.MouseEvent)
    }
  }
  return (
    <button
      type="button"
      data-slot="image-grid-tile"
      data-holding={longPress.pressing || undefined}
      aria-pressed={isSelected}
      aria-label={`${image.alt}${isSelected ? ", selected" : ""}`}
      onClick={() => onToggle(image)}
      {...longPress.handlers}
      onKeyDown={handleKeyDown}
      className={cn(
        "group relative min-w-0 overflow-hidden rounded-lg border bg-muted text-left outline-none transition-[border-color,box-shadow,transform] duration-[120ms] ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
        isSelected
          ? "border-border bg-card ring-3 ring-ring/50"
          : "border-border/35 hover:border-border hover:bg-accent/60",
      )}
    >
      <span data-slot="image-grid-tile-media" className="block w-full overflow-hidden bg-muted">
        <img
          src={image.src}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
        />
      </span>
      {isSelected ? (
        <span
          aria-hidden="true"
          className="s02-check-pop absolute top-2 right-2 inline-flex size-5 items-center justify-center rounded-full bg-foreground text-background shadow-[var(--shadow-surface)] motion-reduce:animate-none"
        >
          <Check size={12} weight="bold" />
        </span>
      ) : null}
      {image.caption ? (
        <span className="block truncate px-2 py-1.5 text-xs font-normal text-foreground">
          {image.caption}
        </span>
      ) : null}
      {image.meta ? <span className="sr-only">{image.meta}</span> : null}
      <span
        aria-hidden
        data-slot="image-grid-hold"
        className="absolute bottom-0 left-2 h-0.5 rounded-full bg-brand transition-[width] ease-linear motion-reduce:transition-none"
        style={{
          width: longPress.pressing ? "calc(100% - 1rem)" : "0%",
          transitionDuration: longPress.pressing ? `${longPress.threshold}ms` : "120ms",
        }}
      />
    </button>
  )
}

function ImageGrid({
  images = [],
  label = "Image grid",
  columns = 3,
  aspect = "square",
  multiple = true,
  selectedIds,
  defaultSelectedIds = [],
  onSelectionChange,
  onLongPress,
  showSelectionBadge = true,
  className,
  ...props
}: ImageGridProps) {
  const [internalSelected, setInternalSelected] = React.useState<string[]>(defaultSelectedIds)
  const selected = selectedIds ?? internalSelected
  const selectedImages = images.filter((image) => selected.includes(image.id))

  const toggle = (image: ImageGridItem) => {
    const next = selected.includes(image.id)
      ? selected.filter((id) => id !== image.id)
      : multiple
        ? [...selected, image.id]
        : [image.id]
    if (selectedIds === undefined) setInternalSelected(next)
    onSelectionChange?.(
      next,
      images.filter((item) => next.includes(item.id)),
    )
  }

  const clear = () => {
    if (selectedIds === undefined) setInternalSelected([])
    onSelectionChange?.([], [])
  }

  return (
    <div data-slot="image-grid" className={cn("flex w-full min-w-0 flex-col gap-3", className)} {...props}>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
        <span className="min-w-0 truncate text-sm font-normal text-muted-foreground">{label}</span>
        <div className="flex shrink-0 items-center gap-2">
          {showSelectionBadge ? (
            <Badge variant="outline" aria-live="polite" className="font-dotmatrix tabular-nums">
              <span key={selectedImages.length} className="sr-only">
                {selectedImages.length} selected
              </span>
              <span aria-hidden="true" className="inline-flex items-baseline gap-1">
                <span key={`n-${selectedImages.length}`} className="s02-pop-in inline-block motion-reduce:animate-none">
                  {selectedImages.length}
                </span>
                selected
              </span>
            </Badge>
          ) : null}
          {selectedImages.length > 0 ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={clear}
              className="min-h-11 transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:active:scale-100 sm:min-h-8"
            >
              Clear
            </Button>
          ) : null}
        </div>
      </div>

      {images.length === 0 ? (
        <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-border/35 bg-muted px-4 text-center text-sm font-normal text-muted-foreground">
          No images in this grid
        </div>
      ) : (
        <div
          role="group"
          aria-label={label}
          className={cn("s02-list-in motion-reduce:animate-none", imageGridVariants({ columns, aspect }))}
        >
          {images.map((image) => (
            <ImageGridTile
              key={image.id}
              image={image}
              isSelected={selected.includes(image.id)}
              onToggle={toggle}
              onLongPress={onLongPress}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export { ImageGrid }
