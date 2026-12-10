import { cva, type VariantProps } from "class-variance-authority"

/* Inline-flex host for the dropdown trigger; menu chrome comes from DropdownMenu. */
export const messageMenuVariants = cva("inline-flex shrink-0 items-center", {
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

export type MessageMenuVariantProps = VariantProps<typeof messageMenuVariants>
