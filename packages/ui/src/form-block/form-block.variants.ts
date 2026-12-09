import { cva, type VariantProps } from "class-variance-authority"

/**
 * Matte signup/newsletter section. `card` is the default raised ash surface,
 * `tonal` is a quiet muted wash, and `flat` keeps the page canvas with only a
 * hairline top. All three stay flat with a `border-border/35` hairline —
 * no glass, no gradient, no stacked shadows.
 */
export const formBlockVariants = cva(
  "flex w-full flex-col items-center gap-4 rounded-2xl px-5 py-8 text-center transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none sm:px-8 sm:py-10",
  {
    variants: {
      surface: {
        card: "border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-surface)]",
        tonal: "border border-border/35 bg-muted/40 text-foreground",
        flat: "border-t border-border/35 bg-transparent text-foreground",
      },
    },
    defaultVariants: { surface: "card" },
  },
)

export type FormBlockVariantProps = VariantProps<typeof formBlockVariants>
