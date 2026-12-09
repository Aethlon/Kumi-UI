import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. The quiet variant drops the
   card fill to the page canvas so a draft reads as provisional. */
export const generatedTextCardVariants = cva(
  "group/generated-text-card w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-border/35 bg-card font-normal text-card-foreground shadow-[var(--shadow-surface)] transition-[border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-within:border-ring/60",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-border/25 bg-background",
      },
      size: {
        sm: "p-3",
        md: "p-4",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type GeneratedTextCardVariantProps = VariantProps<typeof generatedTextCardVariants>
