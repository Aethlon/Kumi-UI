import { cva, type VariantProps } from "class-variance-authority"

export const quickInputVariants = cva(
  "relative flex w-full min-w-0 items-center text-foreground transition-[background-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        boxed: "rounded-lg border border-border/35 bg-card px-1",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type QuickInputVariantProps = VariantProps<typeof quickInputVariants>
