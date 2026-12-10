import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card, hairline border, no palette utilities, no bold. */
export const timelineScrubberVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent p-0",
      },
      size: {
        sm: "gap-2 p-3 text-xs",
        md: "",
        lg: "gap-4 p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type TimelineScrubberVariantProps = VariantProps<typeof timelineScrubberVariants>
