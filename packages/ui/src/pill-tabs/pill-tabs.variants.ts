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
  "inline-flex flex-none shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-border/35 bg-card px-3 text-sm font-normal text-muted-foreground transition-[background-color,color,border-color] duration-200 ease-[var(--ease-snappy)] hover:text-foreground data-active:border-foreground data-active:bg-foreground data-active:text-background focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none [&>span.absolute]:hidden",
  {
    variants: {
      size: {
        sm: "h-7 px-2.5 text-xs",
        md: "h-8 px-3 text-sm",
        lg: "h-9 px-4 text-sm",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export type PillTabsListVariantProps = VariantProps<typeof pillTabsListVariants>
export type PillTabsTriggerVariantProps = VariantProps<typeof pillTabsTriggerVariants>
