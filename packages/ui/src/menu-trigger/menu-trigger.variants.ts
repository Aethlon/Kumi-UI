import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const menuTriggerVariants = cva(
  "inline-flex max-w-full items-center font-normal text-foreground",
  {
    variants: {
      variant: {
        outline: "",
        ghost: "text-muted-foreground",
        secondary: "",
        quiet: "text-muted-foreground",
      },
      size: { sm: "text-xs", md: "text-sm", lg: "text-sm" },
    },
    defaultVariants: { variant: "outline", size: "md" },
  },
)

export type MenuTriggerVariantProps = VariantProps<typeof menuTriggerVariants>
