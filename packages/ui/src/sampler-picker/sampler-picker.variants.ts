import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const samplerPickerVariants = cva("flex w-full min-w-0 flex-col gap-2", {
  variants: {
    variant: {
      default: "",
      quiet: "[&_[data-slot=sampler-picker-option]]:bg-muted/40",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type SamplerPickerVariantProps = VariantProps<typeof samplerPickerVariants>
