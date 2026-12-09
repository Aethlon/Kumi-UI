import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const upscaleButtonVariants = cva("flex w-full max-w-xs min-w-0 flex-col gap-2", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type UpscaleButtonVariantProps = VariantProps<typeof upscaleButtonVariants>
