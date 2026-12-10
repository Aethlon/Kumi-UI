import { cva, type VariantProps } from "class-variance-authority"

export const diffViewerProVariants = cva(
  "w-full max-w-2xl overflow-hidden text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        card: "rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]",
        plain: "rounded-lg bg-muted/40",
      },
      density: {
        default: "",
        compact: "",
      },
    },
    defaultVariants: { variant: "card", density: "default" },
  },
)

export type DiffViewerProVariantProps = VariantProps<typeof diffViewerProVariants>
