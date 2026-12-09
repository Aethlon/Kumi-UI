import { cva, type VariantProps } from "class-variance-authority"

/* Slide media sizing lives on the slide slot so the track can stay static. */
export const imageCarouselVariants = cva(
  "w-full min-w-0 overflow-hidden rounded-2xl border bg-card text-sm font-normal text-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
  {
    variants: {
      tone: {
        default: "border-border/35 shadow-[var(--shadow-surface)]",
        quiet: "border-transparent shadow-none",
      },
      aspect: {
        video: "[&_[data-slot=image-carousel-media]]:aspect-video",
        standard: "[&_[data-slot=image-carousel-media]]:aspect-[4/3]",
        wide: "[&_[data-slot=image-carousel-media]]:aspect-[21/9]",
      },
    },
    defaultVariants: { tone: "default", aspect: "video" },
  },
)

export type ImageCarouselVariantProps = VariantProps<typeof imageCarouselVariants>
