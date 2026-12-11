import { cva, type VariantProps } from "class-variance-authority"

export const findingsPanelVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-card-foreground",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-border/25 bg-background",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export const findingsPanelChipVariants = cva(
  "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-xs font-normal whitespace-nowrap transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
  {
    variants: {
      selected: {
        true: "bg-foreground text-background",
        false: "bg-muted/60 text-muted-foreground hover:bg-accent hover:text-foreground",
      },
    },
    defaultVariants: { selected: false },
  },
)

export type FindingsPanelVariantProps = VariantProps<typeof findingsPanelVariants>
export type FindingsPanelChipVariantProps = VariantProps<typeof findingsPanelChipVariants>
