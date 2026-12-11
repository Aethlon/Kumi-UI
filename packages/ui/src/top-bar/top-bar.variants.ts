import { cva, type VariantProps } from "class-variance-authority"

export const topBarVariants = cva(
  "w-full bg-background text-foreground transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
  variants: {
    variant: {
      default: "border-b border-border/35",
      muted: "border-b border-border/35 bg-muted/60",
      quiet: "border-b border-transparent",
    },
    position: {
      fixed: "fixed inset-x-0 top-0 z-50",
      sticky: "sticky top-0 z-40",
      static: "relative",
    },
    size: {
      sm: "px-3 sm:px-4",
      md: "px-4 sm:px-6",
      lg: "px-4 sm:px-8",
    },
  },
  defaultVariants: { variant: "default", position: "sticky", size: "md" },
})

export const topBarInnerVariants = cva(
  "mx-auto flex w-full max-w-7xl items-center gap-3",
  {
    variants: {
      size: {
        sm: "h-10",
        md: "h-12",
        lg: "h-14",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export type TopBarVariantProps = VariantProps<typeof topBarVariants>
