import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte semantic surfaces, hairline borders, no palette utilities. */
export const audioCardVariants = cva(
  "flex w-full min-w-0 flex-col rounded-2xl border font-normal text-card-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        quiet: "border-border/25 bg-transparent shadow-none",
        muted: "border-border/35 bg-muted/50",
      },
      size: {
        sm: "gap-2.5 p-3",
        md: "gap-3 p-4",
        lg: "gap-3.5 p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)

export type AudioCardVariantProps = VariantProps<typeof audioCardVariants>
