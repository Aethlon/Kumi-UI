import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const micButtonPressVariants = cva(
  "inline-flex items-center gap-2 font-normal transition-[background-color,color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-lg border border-border/35 bg-card px-2 py-1.5",
        quiet: "rounded-lg border border-transparent bg-transparent px-2 py-1.5",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type MicButtonPressVariantProps = VariantProps<typeof micButtonPressVariants>
