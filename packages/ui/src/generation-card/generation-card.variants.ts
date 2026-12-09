import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const generationCardVariants = cva(
  "flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border/35 bg-card text-sm font-normal text-card-foreground transition-[border-color,background-color] duration-150 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "bg-muted/40",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const generationCardToneVariants = cva("", {
  variants: {
    tone: {
      sky: "bg-rx-sky/15 text-rx-sky",
      emerald: "bg-rx-emerald/15 text-rx-emerald",
      amber: "bg-rx-amber/15 text-rx-amber",
      violet: "bg-rx-violet/15 text-rx-violet",
      cyan: "bg-rx-cyan/15 text-rx-cyan",
      rose: "bg-rx-rose/15 text-rx-rose",
      orange: "bg-rx-orange/15 text-rx-orange",
    },
  },
  defaultVariants: { tone: "sky" },
})

export type GenerationCardVariantProps = VariantProps<typeof generationCardVariants>
