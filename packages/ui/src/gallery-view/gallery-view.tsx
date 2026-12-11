import { CheckIcon as Check, ImageIcon as Image, ImagesIcon as Images } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { galleryViewVariants, type GalleryViewVariantProps } from "./gallery-view.variants"
import type { GalleryItem, GalleryTone, GalleryViewProps } from "./gallery-view.types"

const TONE_TILE: Record<GalleryTone, string> = {
  sky: "bg-rx-sky/15 text-rx-sky",
  emerald: "bg-rx-emerald/15 text-rx-emerald",
  amber: "bg-rx-amber/15 text-rx-amber",
  rose: "bg-rx-rose/15 text-rx-rose",
  violet: "bg-rx-violet/15 text-rx-violet",
  cyan: "bg-rx-cyan/15 text-rx-cyan",
  orange: "bg-rx-orange/15 text-rx-orange",
  brand: "bg-brand/15 text-brand",
  muted: "bg-muted text-muted-foreground",
}

function GalleryView({
  items,
  selectedId,
  onSelect,
  emptyTitle = "No media yet",
  emptyDescription = "Thumbnails you add will appear here.",
  className,
  variant,
  size,
  children,
  ...props
}: GalleryViewProps & GalleryViewVariantProps) {
  const renderItem = (item: GalleryItem, index: number) => {
    const selected = selectedId === item.id
    const interactive = Boolean(onSelect)
    const thumb = (
      <>
        {item.src ? (
          <img
            src={item.src}
            alt={item.alt ?? ""}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 ease-[var(--ease-snappy)] group-hover/gv:scale-[1.03] group-focus-within/gv:scale-[1.03] motion-reduce:transition-none"
          />
        ) : (
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-0 grid place-items-center transition-transform duration-200 ease-[var(--ease-snappy)] group-hover/gv:scale-[1.03] group-focus-within/gv:scale-[1.03] motion-reduce:transition-none",
              TONE_TILE[item.tone ?? "muted"],
            )}
          >
            <Image size={30} weight="light" />
          </span>
        )}
        <span className="absolute left-2 top-2 rounded-md bg-background/85 px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        {selected ? (
          <span className="s02-check-pop absolute right-2 top-2 grid size-5 place-items-center rounded-full bg-brand text-brand-foreground motion-reduce:animate-none">
            <Check size={12} weight="light" aria-hidden="true" />
          </span>
        ) : null}
      </>
    )
    const thumbClass = cn(
      "relative block aspect-[4/3] w-full overflow-hidden bg-muted transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
      interactive &&
        "cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98]",
    )
    return (
      <figure
        key={item.id}
        data-slot="gallery-view-item"
        data-selected={selected || undefined}
        className={cn(
          "group/gv m-0 flex min-w-0 flex-col overflow-hidden rounded-lg border border-border/35 bg-card shadow-[var(--shadow-surface)] transition-[border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          selected && "border-brand/60",
        )}
      >
        {interactive ? (
          <button
            type="button"
            aria-label={`View ${item.title}`}
            aria-current={selected ? "true" : undefined}
            onClick={() => onSelect?.(item.id, item)}
            className={thumbClass}
          >
            {thumb}
          </button>
        ) : (
          <div className={thumbClass}>{thumb}</div>
        )}
        <figcaption className="flex flex-col gap-0.5 p-2.5">
          <span className="truncate text-sm font-normal text-foreground">{item.title}</span>
          {item.caption ? <span className="truncate text-xs font-normal text-muted-foreground">{item.caption}</span> : null}
          {item.meta ? <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">{item.meta}</span> : null}
        </figcaption>
      </figure>
    )
  }

  return (
    <div data-slot="gallery-view" className={cn(galleryViewVariants({ variant, size }), className)} {...props}>
      {!items || items.length === 0 ? (
        children ?? (
          <div className="flex flex-col items-center gap-1.5 rounded-2xl border border-border/35 bg-card px-4 py-8 text-center shadow-[var(--shadow-surface)]">
            <Images size={28} weight="light" aria-hidden="true" className="text-muted-foreground" />
            <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
            <p className="max-w-64 text-xs font-normal text-muted-foreground">{emptyDescription}</p>
          </div>
        )
      ) : (
        <div data-gallery-grid="" className="s02-list-in grid grid-cols-2 gap-3">
          {items.map(renderItem)}
        </div>
      )}
    </div>
  )
}

export { GalleryView }
