import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const currencyInputVariants = cva("grid w-full max-w-sm gap-2", {
  variants: {
    size: {
      default: "",
      sm: "max-w-xs [&_input]:min-h-11 sm:[&_input]:min-h-8 [&_input]:py-1 [&_input]:text-xs",
    },
  },
  defaultVariants: { size: "default" },
})

export type CurrencyInputVariantProps = VariantProps<typeof currencyInputVariants>
