import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const percentInputVariants = cva("grid w-full max-w-sm gap-2", {
  variants: {
    size: {
      default: "",
      sm: "max-w-xs [&_input]:min-h-11 [&_input]:py-1 [&_input]:text-xs sm:[&_input]:min-h-8",
    },
  },
  defaultVariants: { size: "default" },
})

export type PercentInputVariantProps = VariantProps<typeof percentInputVariants>
