import * as React from "react"
import { Check } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { imageGridVariants } from "./image-grid.variants"
import type { ImageGridItem, ImageGridProps } from "./image-grid.types"

function ImageGrid({
  images = [],
  label = "Image grid",
  columns = 3,
  aspect = "square",
  multiple = true,
  selectedIds,
  defaultSelectedIds = [],
  onSelectionChange,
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
            <Badge variant="outline" aria-live="polite" className="font-dotmatrix">
              {selectedImages.length} selected
            </Badge>
          ) : null}
          {selectedImages.length > 0 ? (
            <Button variant="ghost" size="sm" onClick={clear}>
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
          className={cn(imageGridVariants({ columns, aspect }))}
        >
          {images.map((image) => {
            const isSelected = selected.includes(image.id)
            return (
              <button
                key={image.id}
                type="button"
                data-slot="image-grid-tile"
                aria-pressed={isSelected}
                aria-label={`${image.alt}${isSelected ? ", selected" : ""}`}
                onClick={() => toggle(image)}
                className={cn(
                  "group relative min-w-0 overflow-hidden rounded-lg border bg-muted text-left transition-[border-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isSelected
                    ? "border-border bg-card ring-3 ring-ring/50"
                    : "border-border/35 hover:border-border hover:bg-accent/60",
                )}
              >
                <span
                  data-slot="image-grid-tile-media"
                  className="block w-full overflow-hidden bg-muted"
                >
                  <img
                    src={image.src}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </span>
                {isSelected ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-2 right-2 inline-flex size-5 items-center justify-center rounded-full bg-foreground text-background shadow-[var(--shadow-surface)]"
                  >
                    <Check size={12} weight="bold" />
                  </span>
                ) : null}
                {image.caption ? (
                  <span className="block truncate px-2 py-1.5 text-xs font-normal text-foreground">
                    {image.caption}
                  </span>
                ) : null}
                {image.meta ? (
                  <span className="sr-only">{image.meta}</span>
                ) : null}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export { ImageGrid }
