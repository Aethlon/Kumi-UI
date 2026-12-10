import { cva, type VariantProps } from "class-variance-authority"

export const navSectionVariants = cva("flex w-full min-w-0 flex-col", {
  variants: {
    variant: {
      default: "",
      quiet: "",
      bordered: "rounded-2xl border border-border/35 bg-card p-3",
    },
    size: {
      sm: "gap-1.5",
      md: "gap-2",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export const navSectionLabelVariants = cva(
  "min-w-0 truncate font-dotmatrix text-xs font-normal tracking-wide text-muted-foreground uppercase",
  {
    variants: {
      variant: {
        default: "",
        quiet: "",
        bordered: "",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type NavSectionVariantProps = VariantProps<typeof navSectionVariants>
export type NavSectionLabelVariantProps = VariantProps<typeof navSectionLabelVariants>
