import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const promptGalleryVariants = cva("flex w-full min-w-0 flex-col gap-3", {
  variants: {
    variant: {
      default: "",
      quiet: "[&_[data-slot=prompt-gallery-card]]:bg-muted/30",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export const promptGalleryChipVariants = cva(
  "inline-flex h-7 min-h-11 shrink-0 cursor-pointer items-center rounded-full border px-2.5 text-xs font-normal whitespace-nowrap transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 motion-reduce:active:scale-100 sm:min-h-0",
  {
    variants: {
      selected: {
        true: "border-brand/60 bg-brand/15 text-foreground",
        false: "border-border/35 bg-muted/50 text-muted-foreground hover:bg-accent hover:text-foreground",
      },
    },
    defaultVariants: { selected: false },
  },
)

export type PromptGalleryVariantProps = VariantProps<typeof promptGalleryVariants>
