import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte semantic surfaces, hairline /35 borders, eased tweens. */
export const galleryBlockVariants = cva("flex w-full min-w-0 flex-col gap-6")

/* Mobile (390px) is always 2 columns; larger column counts land at sm/lg.
   Masonry uses CSS columns with a balanced fill; grid uses a uniform track. */
export const galleryBlockGridVariants = cva("w-full min-w-0", {
  variants: {
    layout: {
      masonry: "columns-2 gap-3 sm:gap-4",
      grid: "grid grid-cols-2 gap-3 sm:gap-4",
    },
    columns: {
      "2": "",
      "3": "",
      "4": "",
    },
  },
  compoundVariants: [
    { layout: "grid", columns: "2", class: "lg:grid-cols-2" },
    { layout: "grid", columns: "3", class: "sm:grid-cols-3" },
    { layout: "grid", columns: "4", class: "sm:grid-cols-3 lg:grid-cols-4" },
    { layout: "masonry", columns: "2", class: "lg:columns-2" },
    { layout: "masonry", columns: "3", class: "sm:columns-3" },
    { layout: "masonry", columns: "4", class: "sm:columns-3 lg:columns-4" },
  ],
  defaultVariants: { layout: "masonry", columns: "3" },
})

/* Masonry cells need a bottom margin + break guard; grid cells rely on gap. */
export const galleryBlockItemVariants = cva("", {
  variants: {
    layout: {
      masonry: "mb-3 break-inside-avoid sm:mb-4",
      grid: "",
    },
  },
  defaultVariants: { layout: "masonry" },
})

export const galleryBlockTileVariants = cva(
  "group relative block w-full min-w-0 overflow-hidden rounded-lg border border-border/35 bg-muted text-left transition-[border-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:border-border focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
  {
    variants: {
      selected: {
        true: "border-foreground/60 ring-3 ring-ring/50",
        false: "",
      },
    },
    defaultVariants: { selected: false },
  },
)

export const galleryBlockMediaVariants = cva("relative block w-full overflow-hidden bg-muted", {
  variants: {
    aspect: {
      wide: "aspect-video",
      landscape: "aspect-[4/3]",
      square: "aspect-square",
      portrait: "aspect-[3/4]",
      tall: "aspect-[3/5]",
    },
  },
  defaultVariants: { aspect: "landscape" },
})

/* Caption bar is an opaque matte strip revealed on hover/focus (eased opacity
   only) and pinned open while the piece is selected. */
export const galleryBlockCaptionVariants = cva(
  "absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 border-t border-border/35 bg-card/95 px-3 py-2 transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      selected: {
        true: "opacity-100",
        false: "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 group-active:opacity-100",
      },
    },
    defaultVariants: { selected: false },
  },
)

export type GalleryBlockVariantProps = VariantProps<typeof galleryBlockGridVariants>
