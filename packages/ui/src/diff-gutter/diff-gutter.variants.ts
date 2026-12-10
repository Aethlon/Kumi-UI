import { cva, type VariantProps } from "class-variance-authority"

export const diffGutterVariants = cva(
  "shrink-0 font-dotmatrix text-xs text-muted-foreground/70 tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] select-none",
  {
    variants: {
      variant: {
        plain: "",
        boxed: "rounded-lg border border-border/35 bg-muted/40",
      },
      density: {
        default: "",
        compact: "",
      },
    },
    defaultVariants: { variant: "plain", density: "default" },
  },
)

export type DiffGutterVariantProps = VariantProps<typeof diffGutterVariants>
