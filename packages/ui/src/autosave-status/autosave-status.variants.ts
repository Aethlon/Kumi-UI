import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const autosaveStatusVariants = cva(
  "inline-flex max-w-full flex-wrap items-center gap-1.5 font-normal transition-[background-color,color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-lg border border-border/35 bg-card px-2.5 py-1.5",
        quiet: "border border-transparent bg-transparent p-0",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type AutosaveStatusVariantProps = VariantProps<typeof autosaveStatusVariants>
