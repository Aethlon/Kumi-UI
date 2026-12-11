import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte card, one hairline, no palette utilities. */
export const audioPlayerCardVariants = cva(
  "flex w-full max-w-md flex-col gap-4 rounded-2xl border border-border/35 text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground shadow-[var(--shadow-card)]",
        quiet: "bg-background text-foreground",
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

export type AudioPlayerCardVariantProps = VariantProps<typeof audioPlayerCardVariants>
