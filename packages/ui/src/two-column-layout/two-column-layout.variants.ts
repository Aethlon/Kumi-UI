import { cva, type VariantProps } from "class-variance-authority"

export const twoColumnLayoutVariants = cva("grid w-full min-w-0 grid-cols-1", {
  variants: {
    variant: {
      equal: "md:grid-cols-2",
      lead: "md:grid-cols-[2fr_1fr]",
      trail: "md:grid-cols-[1fr_2fr]",
      aside: "md:grid-cols-[1fr_3fr]",
    },
    size: {
      sm: "gap-3 sm:gap-4",
      default: "gap-4 sm:gap-6",
      lg: "gap-6 sm:gap-8",
    },
  },
  defaultVariants: { variant: "lead", size: "default" },
})

export type TwoColumnLayoutVariantProps = VariantProps<typeof twoColumnLayoutVariants>
