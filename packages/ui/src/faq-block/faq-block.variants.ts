import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: semantic surfaces, hairline borders, eased transitions. */
export const faqBlockVariants = cva(
  "flex w-full min-w-0 flex-col gap-5 text-foreground",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        card: "rounded-2xl border border-border/35 bg-card p-5 shadow-[var(--shadow-card)] sm:p-6",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export const faqBlockItemVariants = cva(
  "border-b border-border/35 last:border-b-0",
)

export type FaqBlockVariantProps = VariantProps<typeof faqBlockVariants>
