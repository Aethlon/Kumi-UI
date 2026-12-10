import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: brand-tinted tip callout. The brand rule + tint is the family
   signal (vs Note's neutral muted box and Hint's boxless muted line). */
export const tipVariants = cva(
  "flex w-full min-w-0 items-start gap-2.5 rounded-lg border font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-brand/35 bg-brand/10 text-foreground",
        outline: "border-brand/35 bg-transparent text-foreground",
        quiet: "border-transparent bg-transparent text-muted-foreground",
      },
      size: {
        sm: "px-2.5 py-2 text-xs",
        default: "px-3 py-2.5 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type TipVariantProps = VariantProps<typeof tipVariants>
