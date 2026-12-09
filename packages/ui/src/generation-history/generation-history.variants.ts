import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const generationHistoryVariants = cva(
  "flex w-full min-w-0 flex-col gap-2 rounded-2xl border border-border/35 bg-card p-3",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent p-0",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type GenerationHistoryVariantProps = VariantProps<typeof generationHistoryVariants>
