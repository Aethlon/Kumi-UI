import * as React from "react"
import { Check, Image as ImageIcon } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import {
  galleryBlockCaptionVariants,
  galleryBlockGridVariants,
  galleryBlockItemVariants,
  galleryBlockMediaVariants,
  galleryBlockTileVariants,
  galleryBlockVariants,
  type GalleryBlockVariantProps,
} from "./gallery-block.variants"
import type { GalleryBlockItem, GalleryBlockProps } from "./gallery-block.types"

function GalleryBlockMedia({ item }: { item: GalleryBlockItem }) {
  const [failed, setFailed] = React.useState(false)
  const showImage = item.src !== undefined && item.src !== "" && !failed

  return (
    <span
      data-slot="gallery-block-media"
      aria-hidden="true"
      className={galleryBlockMediaVariants({ aspect: item.aspect })}
    >
      {showImage ? (
        <img
          src={item.src}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
          <ImageIcon size={20} weight="light" aria-hidden />
          {item.meta ? (
            <span className="font-dotmatrix text-xs tracking-widest">{item.meta}</span>
          ) : null}
        </span>
      )}
    </span>
  )
}

function GalleryBlock({
  className,
  eyebrow,
  title,
  description,
  action,
  items = [],
  layout = "masonry",
  columns,
  selectedId,
  defaultSelectedId = null,
  onSelectedIdChange,
  onSelect,
  showCount = true,
  gridClassName,
  ...props
}: GalleryBlockProps & GalleryBlockVariantProps) {
  const headingId = React.useId().replace(/:/g, "")
  const [internalSelectedId, setInternalSelectedId] = React.useState<string | null>(
    defaultSelectedId,
  )
  const activeId = selectedId !== undefined ? selectedId : internalSelectedId
  const hasHeader =
    eyebrow !== undefined || title !== undefined || description !== undefined || action !== undefined || showCount

  const activate = (item: GalleryBlockItem) => {
    const nextId = activeId === item.id ? null : item.id
    if (selectedId === undefined) setInternalSelectedId(nextId)
    onSelectedIdChange?.(nextId, nextId === null ? null : item)
    onSelect?.(item)
  }

  return (
    <section
      data-slot="gallery-block"
      aria-labelledby={title !== undefined ? headingId : undefined}
      className={cn(galleryBlockVariants(), className)}
      {...props}
    >
      {hasHeader ? (
        <div data-slot="gallery-block-header" className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-2.5">
            {eyebrow ? (
              <p
                data-slot="gallery-block-eyebrow"
                className="font-dotmatrix text-xs tracking-widest text-brand uppercase"
              >
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2
                id={headingId}
                data-slot="gallery-block-title"
                className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                {title}
              </h2>
            ) : null}
            {description ? (
              <p
                data-slot="gallery-block-description"
                className="max-w-2xl text-base font-normal leading-relaxed text-muted-foreground"
              >
                {description}
              </p>
            ) : null}
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {showCount ? (
              <Badge variant="outline" className="font-dotmatrix">
                {items.length} {items.length === 1 ? "piece" : "pieces"}
              </Badge>
            ) : null}
            {action}
          </div>
        </div>
      ) : null}

      {items.length === 0 ? (
        <div
          data-slot="gallery-block-empty"
          className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-border/35 bg-muted px-4 py-10 text-center"
        >
          <ImageIcon size={20} weight="light" aria-hidden className="text-muted-foreground" />
          <p className="text-sm font-normal text-muted-foreground">No pieces in this gallery yet</p>
        </div>
      ) : (
        <ul
          data-slot="gallery-block-grid"
          className={cn(galleryBlockGridVariants({ layout, columns }), "s02-list-in motion-reduce:[&>*]:animate-none motion-reduce:[&>*]:opacity-100", gridClassName)}
        >
          {items.map((item) => {
            const isSelected = activeId === item.id
            const labelParts = [item.title, item.caption, item.kind, item.meta].filter(Boolean)
            const label = `${labelParts.join(", ")}${isSelected ? ", selected" : ""}`
            return (
              <li
                key={item.id}
                data-slot="gallery-block-item"
                className={galleryBlockItemVariants({ layout })}
              >
                <button
                  type="button"
                  data-slot="gallery-block-tile"
                  data-selected={isSelected || undefined}
                  aria-pressed={isSelected}
                  aria-label={label}
                  onClick={() => activate(item)}
                  className={galleryBlockTileVariants({ selected: isSelected })}
                >
                  <GalleryBlockMedia item={item} />
                  {isSelected ? (
                    <span
                      aria-hidden="true"
                      data-slot="gallery-block-check"
                      className="absolute top-2 right-2 inline-flex size-5 items-center justify-center rounded-full bg-foreground text-background shadow-[var(--shadow-surface)]"
                    >
                      <Check size={12} weight="light" />
                    </span>
                  ) : null}
                  <span
                    data-slot="gallery-block-caption"
                    className={galleryBlockCaptionVariants({ selected: isSelected })}
                  >
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="truncate text-sm font-normal text-foreground">{item.title}</span>
                      {item.caption ? (
                        <span className="truncate text-xs font-normal text-muted-foreground">
                          {item.caption}
                        </span>
                      ) : null}
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      {item.kind ? (
                        <Badge variant="outline" className="font-dotmatrix">
                          {item.kind}
                        </Badge>
                      ) : null}
                      {item.meta ? (
                        <span className="font-dotmatrix text-xs text-muted-foreground">{item.meta}</span>
                      ) : null}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export { GalleryBlock }
