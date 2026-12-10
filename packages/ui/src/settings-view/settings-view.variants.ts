import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card, hairline border, no palette utilities, no bold. */
export const settingsViewVariants = cva(
  "flex w-full min-w-0 flex-col gap-4 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0",
      },
      size: {
        sm: "gap-3 p-3 text-xs",
        md: "",
        lg: "gap-5 p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type SettingsViewVariantProps = VariantProps<typeof settingsViewVariants>
