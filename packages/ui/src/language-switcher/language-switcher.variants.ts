import { cva, type VariantProps } from "class-variance-authority"

/* Applied over the shared Button trigger; `quiet` drops the outline. */
export const languageSwitcherVariants = cva("", {
  variants: {
    variant: {
      default: "",
      quiet: "text-muted-foreground hover:text-foreground",
    },
    size: {
      sm: "text-xs",
      default: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export type LanguageSwitcherVariantProps = VariantProps<typeof languageSwitcherVariants>
