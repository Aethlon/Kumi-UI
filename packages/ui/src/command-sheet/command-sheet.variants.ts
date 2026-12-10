import { cva, type VariantProps } from "class-variance-authority"

/* Applied over the Button trigger; `quiet` drops the outline fill. */
export const commandSheetVariants = cva("max-w-full font-normal", {
  variants: {
    variant: { default: "", quiet: "text-muted-foreground hover:text-foreground" },
    size: { sm: "text-xs", md: "text-sm", lg: "text-sm" },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type CommandSheetVariantProps = VariantProps<typeof commandSheetVariants>
