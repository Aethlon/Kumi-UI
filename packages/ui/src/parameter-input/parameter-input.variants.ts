import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const parameterInputVariants = cva(
  "grid w-full max-w-full gap-3 rounded-lg p-3 font-normal text-foreground transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border border-border/35 bg-card",
        quiet: "border border-transparent bg-transparent p-0",
      },
      size: {
        sm: "gap-2 text-xs",
        md: "gap-3 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ParameterInputVariantProps = VariantProps<typeof parameterInputVariants>
