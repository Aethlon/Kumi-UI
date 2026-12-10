import { cva, type VariantProps } from "class-variance-authority"

export const diffLinesVariants = cva(
  "min-w-0 overflow-x-auto font-dotmatrix text-xs text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        plain: "",
        card: "overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]",
      },
      density: {
        default: "",
        compact: "",
      },
    },
    defaultVariants: { variant: "plain", density: "default" },
  },
)

export type DiffLinesVariantProps = VariantProps<typeof diffLinesVariants>
