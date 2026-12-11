import { cva, type VariantProps } from "class-variance-authority"

export const codeFooterVariants = cva(
  "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        bar: "border-t border-border/35 bg-muted/40 px-4 py-1.5",
        plain: "px-1 py-1",
        card: "px-4 pb-3",
      },
      density: {
        default: "",
        compact: "gap-x-2",
      },
    },
    defaultVariants: { variant: "bar", density: "default" },
  },
)

export type CodeFooterVariantProps = VariantProps<typeof codeFooterVariants>
