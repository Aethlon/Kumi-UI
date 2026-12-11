import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. Matte card, hairline ring. */
export const generatedListCardVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 overflow-hidden rounded-2xl border border-border/35 bg-card font-normal text-card-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-150 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "bg-muted/40",
      },
      size: {
        sm: "p-3 text-xs",
        md: "p-4 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const generatedListCardToneVariants = cva("", {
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

export const generatedListCardRowVariants = cva(
  "flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg border border-border/35 bg-background/60 px-2.5 py-2 transition-[background-color,border-color,color] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/60 focus-within:border-border/60 motion-reduce:transition-none",
  {
    variants: {
      checked: {
        true: "border-brand/40 bg-muted/70",
        false: "",
      },
    },
    defaultVariants: { checked: false },
  },
)

export type GeneratedListCardVariantProps = VariantProps<typeof generatedListCardVariants>
export type GeneratedListCardToneVariantProps = VariantProps<typeof generatedListCardToneVariants>
