import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. The size variant
   scales the field through the wrapped Input primitive. */
export const timeFieldVariants = cva("grid w-full max-w-sm gap-2 [&_[data-slot=input-group]]:min-h-11 sm:[&_[data-slot=input-group]]:min-h-9", {
  variants: {
    size: {
      default: "",
      sm: "max-w-xs [&_input]:min-h-11 [&_input]:py-1 [&_input]:text-xs sm:[&_input]:min-h-8",
    },
  },
  defaultVariants: { size: "default" },
})

export type TimeFieldVariantProps = VariantProps<typeof timeFieldVariants>
