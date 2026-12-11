import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. The size variant
   scales the field through the wrapped Input primitive. */
export const urlInputVariants = cva(
  "grid w-full max-w-sm gap-2 [&_[data-slot=input-group]]:min-h-11 sm:[&_[data-slot=input-group]]:min-h-9",
  {
    variants: {
      size: {
        default: "",
        sm: "max-w-xs sm:[&_[data-slot=input-group]]:min-h-8 [&_input]:min-h-8 [&_input]:py-1 [&_input]:text-xs",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export type UrlInputVariantProps = VariantProps<typeof urlInputVariants>
