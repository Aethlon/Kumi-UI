import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: hairline connectors, matte step nodes, no palette utilities. */
export const stepNavVariants = cva("flex w-full max-w-full font-normal", {
  variants: {
    orientation: {
      horizontal: "flex-row items-start",
      vertical: "flex-col",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-sm",
    },
  },
  defaultVariants: { orientation: "horizontal", size: "md" },
})

export type StepNavVariantProps = VariantProps<typeof stepNavVariants>
