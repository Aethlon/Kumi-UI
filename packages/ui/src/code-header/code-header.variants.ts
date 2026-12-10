import { cva, type VariantProps } from "class-variance-authority"

export const codeHeaderVariants = cva(
  "flex min-w-0 items-center gap-2.5 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        bar: "border-b border-border/35 px-4 py-2.5",
        plain: "px-1 py-1",
        card: "px-4 pt-3",
      },
      density: {
        default: "",
        compact: "",
      },
    },
    defaultVariants: { variant: "bar", density: "default" },
  },
)

export type CodeHeaderVariantProps = VariantProps<typeof codeHeaderVariants>
