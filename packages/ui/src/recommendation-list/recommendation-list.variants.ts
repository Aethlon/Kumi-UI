import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline ring, no palette utilities. */
export const recommendationListVariants = cva(
  "w-full min-w-0 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        card:
          "rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)]",
        plain: "border-transparent bg-transparent",
      },
      density: {
        comfortable: "p-4",
        compact: "p-3",
      },
    },
    defaultVariants: { variant: "card", density: "comfortable" },
  },
)

export type RecommendationListVariantProps = VariantProps<
  typeof recommendationListVariants
>
