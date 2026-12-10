import { cva, type VariantProps } from "class-variance-authority"

/* Density presets forwarded to the composed PromptComposer shell classes. */
export const promptBarVariants = cva("", {
  variants: {
    variant: {
      default: "",
      compact: "p-1.5",
      hero: "p-3",
    },
  },
  defaultVariants: { variant: "default" },
})

export type PromptBarVariantProps = VariantProps<typeof promptBarVariants>
