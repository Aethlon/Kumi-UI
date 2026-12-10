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
  "inline-flex flex-1 items-center justify-center gap-1.5 rounded-md font-normal whitespace-nowrap transition-[color,background-color] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
  {
    variants: {
      size: {
        sm: "h-6 px-2 text-xs",
        md: "h-7 px-2.5 text-sm",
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
