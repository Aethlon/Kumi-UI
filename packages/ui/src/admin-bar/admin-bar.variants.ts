import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: tonal admin surfaces (inverted matte, brand, muted) with no
   glass or stacked shadows. Item opacity works on every tonal variant. */
export const adminBarVariants = cva(
  "w-full text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "bg-foreground text-background",
        brand: "bg-brand text-brand-foreground",
        muted: "border-b border-border/35 bg-muted text-foreground",
      },
      size: {
        sm: "px-3 sm:px-4",
        md: "px-4 sm:px-6",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const adminBarInnerVariants = cva(
  "mx-auto flex w-full max-w-7xl items-center gap-3",
  {
    variants: {
      size: {
        sm: "h-8",
        md: "h-10",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const adminBarItemVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-normal whitespace-nowrap opacity-80 transition-opacity duration-200 ease-[var(--ease-snappy)] outline-none hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      active: {
        true: "opacity-100 underline underline-offset-4",
        false: "",
      },
    },
    defaultVariants: { active: false },
  },
)

export type AdminBarVariantProps = VariantProps<typeof adminBarVariants>
export type AdminBarItemVariantProps = VariantProps<typeof adminBarItemVariants>
