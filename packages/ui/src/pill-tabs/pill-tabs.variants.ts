import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: free-standing pills; the active pill is painted with
   data-active (the Tabs sliding indicator is hidden by the trigger). */
export const pillTabsListVariants = cva(
  "inline-flex flex-wrap items-center gap-1 rounded-lg bg-transparent p-0",
  {
    variants: {
      size: {
        sm: "gap-0.5",
        md: "gap-1",
        lg: "gap-1.5",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const pillTabsTriggerVariants = cva(
  "inline-flex flex-none shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-border/35 bg-card px-3 text-sm font-normal text-muted-foreground transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none data-active:border-foreground data-active:bg-foreground data-active:text-background [&>span.absolute]:hidden",
  {
    variants: {
      size: {
        sm: "min-h-11 px-2.5 text-xs sm:min-h-7",
        md: "min-h-11 px-3 text-sm sm:min-h-9",
        lg: "min-h-11 px-4 text-sm sm:min-h-10",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export type PillTabsListVariantProps = VariantProps<typeof pillTabsListVariants>
export type PillTabsTriggerVariantProps = VariantProps<typeof pillTabsTriggerVariants>
