import { cva, type VariantProps } from "class-variance-authority"

export const layoutGridVariants = cva("s02-list-in grid w-full min-w-0", {
  variants: {
    variant: {
      two: "grid-cols-1 sm:grid-cols-2",
      three: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      four: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
      twelve: "grid-cols-1 sm:grid-cols-12",
    },
    size: {
      sm: "gap-2 sm:gap-3",
      default: "gap-3 sm:gap-4",
      lg: "gap-4 sm:gap-6",
    },
  },
  defaultVariants: { variant: "three", size: "default" },
})

export const layoutGridItemVariants = cva(
  "min-w-0 text-sm font-normal text-foreground transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] hover:border-border/60 hover:bg-accent/25 focus-within:border-border/60 focus-within:bg-accent/25 active:scale-[0.995] data-[active=true]:border-brand/60 data-[active=true]:bg-accent motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-lg border border-border/35 bg-card p-3 shadow-[var(--shadow-surface)]",
        quiet: "p-1",
        well: "rounded-lg border border-border/35 bg-muted/50 p-3",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type LayoutGridVariantProps = VariantProps<typeof layoutGridVariants>
export type LayoutGridItemVariantProps = VariantProps<typeof layoutGridItemVariants>
