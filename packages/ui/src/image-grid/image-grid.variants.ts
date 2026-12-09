import { cva, type VariantProps } from "class-variance-authority"

/* Tile grid columns are expressed at the large breakpoint; mobile always
   uses two columns so tiles stay tappable at 390px. */
export const imageGridVariants = cva(
  "grid w-full min-w-0 grid-cols-2 gap-2 sm:gap-3",
  {
    variants: {
      columns: {
        2: "lg:grid-cols-2",
        3: "sm:grid-cols-3 lg:grid-cols-3",
        4: "sm:grid-cols-3 lg:grid-cols-4",
      },
      aspect: {
        square: "[&_[data-slot=image-grid-tile-media]]:aspect-square",
        standard: "[&_[data-slot=image-grid-tile-media]]:aspect-[4/3]",
        video: "[&_[data-slot=image-grid-tile-media]]:aspect-video",
      },
    },
    defaultVariants: { columns: 3, aspect: "square" },
  },
)

export type ImageGridVariantProps = VariantProps<typeof imageGridVariants>
