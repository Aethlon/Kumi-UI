import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte card, one hairline, no palette utilities. */
export const clusterCardVariants = cva(
  "flex w-full min-w-0 items-start gap-3 rounded-2xl border border-border/35 bg-card text-left font-normal text-card-foreground shadow-[var(--shadow-card)] transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      density: {
        sm: "p-3",
        md: "p-3.5",
        lg: "p-4",
      },
      selected: {
        true: "border-brand/60 bg-accent/50",
        false: "hover:bg-accent/40",
      },
    },
    defaultVariants: { variant: "default", density: "md", selected: false },
  },
)

export const clusterCardToneVariants = cva(
  "grid size-8 shrink-0 place-items-center rounded-lg",
  {
    variants: {
      tone: {
        sky: "bg-rx-sky/10 text-rx-sky",
        emerald: "bg-rx-emerald/10 text-rx-emerald",
        amber: "bg-rx-amber/10 text-rx-amber",
        rose: "bg-rx-rose/10 text-rx-rose",
        violet: "bg-rx-violet/10 text-rx-violet",
        cyan: "bg-rx-cyan/10 text-rx-cyan",
        orange: "bg-rx-orange/10 text-rx-orange",
        brand: "bg-brand/10 text-brand",
      },
    },
    defaultVariants: { tone: "sky" },
  },
)

export type ClusterCardVariantProps = VariantProps<typeof clusterCardVariants>
export type ClusterCardToneVariantProps = VariantProps<
  typeof clusterCardToneVariants
>
