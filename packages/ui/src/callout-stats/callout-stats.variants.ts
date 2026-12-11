import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte card, one hairline, no palette utilities. */
export const calloutStatsVariants = cva(
  "w-full rounded-2xl border border-border/35 bg-card font-normal text-card-foreground shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "p-3",
        md: "p-4",
        lg: "p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type CalloutStatsVariantProps = VariantProps<typeof calloutStatsVariants>
