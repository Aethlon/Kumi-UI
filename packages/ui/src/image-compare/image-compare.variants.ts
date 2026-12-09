import { cva, type VariantProps } from "class-variance-authority"

/* Media ratio is keyed off the stage slot; the divider itself is positioned
   by the component from its percentage state. */
export const imageCompareVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 overflow-hidden rounded-2xl border p-2.5 text-sm font-normal text-foreground sm:p-3",
  {
    variants: {
      tone: {
        default: "border-border/35 bg-card shadow-[var(--shadow-surface)]",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      aspect: {
        video: "[&_[data-slot=image-compare-stage]]:aspect-video",
        standard: "[&_[data-slot=image-compare-stage]]:aspect-[4/3]",
        square: "[&_[data-slot=image-compare-stage]]:aspect-square",
      },
    },
    defaultVariants: { tone: "default", aspect: "video" },
  },
)

export type ImageCompareVariantProps = VariantProps<typeof imageCompareVariants>
