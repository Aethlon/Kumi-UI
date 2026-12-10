import { cva, type VariantProps } from "class-variance-authority"

export const surfaceWellVariants = cva(
  "w-full min-w-0 rounded-lg border border-border/35 text-foreground transition-[background-color,border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-muted/50",
        quiet: "border-transparent bg-transparent",
        deep: "border-border/35 bg-muted",
        accent: "border-border/35 bg-accent",
        card: "border-border/35 bg-card",
      },
      size: {
        sm: "p-2.5",
        default: "p-3 sm:p-4",
        lg: "p-4 sm:p-6",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type SurfaceWellVariantProps = VariantProps<typeof surfaceWellVariants>
