import { cva, type VariantProps } from "class-variance-authority"

/* Panel surface only. Preview ratio is keyed off the preview slot. */
export const imageToolsVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 overflow-hidden rounded-2xl border p-3 text-sm font-normal text-foreground sm:p-4",
  {
    variants: {
      tone: {
        default: "border-border/35 bg-card shadow-[var(--shadow-surface)]",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      aspect: {
        video: "[&_[data-slot=image-tools-preview]]:aspect-video",
        standard: "[&_[data-slot=image-tools-preview]]:aspect-[4/3]",
        square: "[&_[data-slot=image-tools-preview]]:aspect-square",
      },
    },
    defaultVariants: { tone: "default", aspect: "video" },
  },
)

export type ImageToolsVariantProps = VariantProps<typeof imageToolsVariants>
