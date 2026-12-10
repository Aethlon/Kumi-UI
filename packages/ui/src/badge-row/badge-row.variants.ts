import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: wrapping row of Badge primitives with an overflow count chip. */
export const badgeRowVariants = cva(
  "flex min-w-0 flex-wrap items-center font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      gap: {
        sm: "gap-1",
        default: "gap-1.5",
        lg: "gap-2",
      },
    },
    defaultVariants: { gap: "default" },
  },
)

export type BadgeRowVariantProps = VariantProps<typeof badgeRowVariants>
