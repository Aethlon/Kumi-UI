import { cva, type VariantProps } from "class-variance-authority"

export const codeToolbarVariants = cva(
  "flex min-w-0 flex-wrap items-center gap-1.5 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        bar: "border-b border-border/35 bg-muted/40 px-2 py-1.5",
        plain: "px-1 py-1",
        bordered: "rounded-lg border border-border/35 bg-card px-2 py-1.5",
      },
      density: {
        default: "",
        compact: "",
      },
    },
    defaultVariants: { variant: "bar", density: "default" },
  },
)

export type CodeToolbarVariantProps = VariantProps<typeof codeToolbarVariants>
