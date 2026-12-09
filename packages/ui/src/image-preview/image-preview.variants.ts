import { cva, type VariantProps } from "class-variance-authority"

/* Root surface for ImagePreview. Media sizing is keyed off the media slot so
   the aspect variant stays in one place. */
export const imagePreviewVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 overflow-hidden rounded-2xl border p-2.5 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-3",
  {
    variants: {
      tone: {
        default: "border-border/35 bg-card shadow-[var(--shadow-surface)]",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      aspect: {
        video: "[&_[data-slot=image-preview-media]]:aspect-video",
        standard: "[&_[data-slot=image-preview-media]]:aspect-[4/3]",
        square: "[&_[data-slot=image-preview-media]]:aspect-square",
        auto: "[&_[data-slot=image-preview-media]]:aspect-auto",
      },
    },
    defaultVariants: { tone: "default", aspect: "video" },
  },
)

export type ImagePreviewVariantProps = VariantProps<typeof imagePreviewVariants>
