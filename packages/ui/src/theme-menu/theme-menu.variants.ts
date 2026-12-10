import { cva, type VariantProps } from "class-variance-authority"

/* Applied over the shared Button trigger; `quiet` drops the outline. */
export const themeMenuVariants = cva("max-w-full font-normal", {
  variants: {
    variant: { default: "", quiet: "text-muted-foreground hover:text-foreground" },
    size: { sm: "text-xs", md: "text-sm", lg: "text-sm" },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type ThemeMenuVariantProps = VariantProps<typeof themeMenuVariants>
