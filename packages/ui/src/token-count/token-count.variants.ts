import { cva, type VariantProps } from "class-variance-authority"

export const tokenCountVariants = cva(
  "flex w-full min-w-0 flex-col gap-1.5 rounded-lg border border-border/35 bg-card p-3 text-foreground transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        quiet: "border-transparent bg-transparent p-0",
      },
      size: {
        sm: "gap-1 text-xs",
        md: "gap-1.5 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type TokenCountVariantProps = VariantProps<typeof tokenCountVariants>
