import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: equal-width segments in one matte track. */
export const segmentedTabsListVariants = cva(
  "inline-flex w-full max-w-full items-center justify-center gap-0.5 rounded-lg border border-border/35 bg-muted p-1 text-muted-foreground shadow-[var(--shadow-surface)]",
  {
    variants: {
      size: {
        sm: "p-0.5",
        md: "p-1",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const segmentedTabsTriggerVariants = cva(
  "inline-flex flex-1 items-center justify-center gap-1.5 rounded-md font-normal whitespace-nowrap transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none",
  {
    variants: {
      size: {
        sm: "min-h-11 px-2 text-xs sm:min-h-7",
        md: "min-h-11 px-2.5 text-sm sm:min-h-9",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export type SegmentedTabsListVariantProps = VariantProps<
  typeof segmentedTabsListVariants
>
export type SegmentedTabsTriggerVariantProps = VariantProps<
  typeof segmentedTabsTriggerVariants
>
