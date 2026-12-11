import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte track, hairline border, eased state transitions. */
export const verticalTabsListVariants = cva(
  "inline-flex w-full max-w-full flex-col items-stretch justify-start gap-0.5 rounded-lg border border-border/35 bg-card p-1.5 text-muted-foreground shadow-[var(--shadow-surface)]",
  {
    variants: {
      size: {
        sm: "p-1",
        md: "p-1.5",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const verticalTabsTriggerVariants = cva(
  "inline-flex touch-manipulation items-center gap-2 rounded-md px-2.5 text-sm font-normal whitespace-nowrap transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-active:bg-muted data-active:text-foreground motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      size: {
        sm: "h-7 px-2 text-xs",
        md: "h-8",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export type VerticalTabsListVariantProps = VariantProps<typeof verticalTabsListVariants>
export type VerticalTabsTriggerVariantProps = VariantProps<typeof verticalTabsTriggerVariants>
