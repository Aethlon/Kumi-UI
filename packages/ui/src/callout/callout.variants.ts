import { cva, type VariantProps } from "class-variance-authority"

/* Matte card with a hairline border and a single tone accent on the left
   edge. Tone lives on the accent + glyph only; chrome stays neutral. */
export const calloutVariants = cva(
  "flex w-full min-w-0 items-start gap-2.5 rounded-2xl border border-l-2 font-normal shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        info: "border-border/35 border-l-rx-sky/60 bg-card",
        success: "border-border/35 border-l-rx-emerald/60 bg-card",
        warning: "border-border/35 border-l-rx-amber/60 bg-card",
        error: "border-border/35 border-l-rx-rose/60 bg-card",
      },
      size: {
        sm: "px-3 py-2.5 text-xs",
        default: "px-4 py-3.5 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type CalloutVariantProps = VariantProps<typeof calloutVariants>
