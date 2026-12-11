import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: one matte track, square icon targets, eased transitions. */
export const iconTabsListVariants = cva(
  "inline-flex max-w-full items-center justify-center gap-0.5 rounded-lg border border-border/35 bg-muted p-1 text-muted-foreground shadow-[var(--shadow-surface)]",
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

export const iconTabsTriggerVariants = cva(
  "inline-flex min-h-11 min-w-11 flex-none shrink-0 touch-manipulation items-center justify-center rounded-md font-normal whitespace-nowrap transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] data-active:text-foreground motion-reduce:transition-none sm:min-h-0 sm:min-w-0 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      size: {
        sm: "size-8",
        md: "size-9",
        lg: "size-10",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export type IconTabsListVariantProps = VariantProps<typeof iconTabsListVariants>
export type IconTabsTriggerVariantProps = VariantProps<typeof iconTabsTriggerVariants>
