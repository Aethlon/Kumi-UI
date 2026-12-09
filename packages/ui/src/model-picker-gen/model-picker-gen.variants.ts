import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const modelPickerGenVariants = cva("flex w-full min-w-0 flex-col gap-2", {
  variants: {
    variant: {
      default: "",
      quiet: "[&_[data-slot=model-picker-gen-option]]:bg-muted/40",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type ModelPickerGenVariantProps = VariantProps<typeof modelPickerGenVariants>
