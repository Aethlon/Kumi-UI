import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: quiet meta strip in dotmatrix type on a muted well. */
export const utilityBarVariants = cva(
  "w-full text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-b border-border/35 bg-muted/60",
        quiet: "border-b border-transparent bg-transparent",
      },
      size: {
        sm: "px-3 sm:px-4",
        md: "px-4 sm:px-6",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const utilityBarInnerVariants = cva(
  "mx-auto flex w-full max-w-7xl items-center gap-3",
  {
    variants: {
      size: {
        sm: "min-h-7",
        md: "min-h-8",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const utilityBarItemVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 font-dotmatrix text-xs font-normal whitespace-nowrap",
  {
    variants: {
      tone: {
        default: "text-muted-foreground",
        brand: "text-brand",
        foreground: "text-foreground",
        warning: "text-rx-amber",
      },
    },
    defaultVariants: { tone: "default" },
  },
)

export type UtilityBarVariantProps = VariantProps<typeof utilityBarVariants>
export type UtilityBarItemVariantProps = VariantProps<typeof utilityBarItemVariants>
