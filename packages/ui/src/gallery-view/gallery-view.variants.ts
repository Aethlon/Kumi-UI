import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte tiles, hairline borders, no bold. Size drives tile count. */
export const galleryViewVariants = cva("w-full min-w-0 font-normal text-foreground", {
  variants: {
    variant: {
      default: "",
      quiet: "[&_[data-slot=gallery-view-item]]:border-transparent [&_[data-slot=gallery-view-item]]:bg-transparent [&_[data-slot=gallery-view-item]]:shadow-none",
    },
    size: {
      sm: "text-xs [&_[data-gallery-grid]]:grid-cols-2",
      md: "text-sm [&_[data-gallery-grid]]:grid-cols-2 sm:[&_[data-gallery-grid]]:grid-cols-3",
      lg: "text-sm [&_[data-gallery-grid]]:grid-cols-2 sm:[&_[data-gallery-grid]]:grid-cols-3 lg:[&_[data-gallery-grid]]:grid-cols-4",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type GalleryViewVariantProps = VariantProps<typeof galleryViewVariants>
