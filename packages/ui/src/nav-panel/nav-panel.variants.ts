import { cva, type VariantProps } from "class-variance-authority"

export const navPanelVariants = cva("min-w-0 rounded-2xl", {
  variants: {
    variant: {
      default: "border border-border/35 bg-card text-card-foreground",
      quiet: "border border-transparent bg-transparent text-foreground",
      inset: "border border-border/35 bg-muted/40 text-foreground",
    },
    size: {
      sm: "p-2",
      md: "p-3",
      lg: "p-4",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type NavPanelVariantProps = VariantProps<typeof navPanelVariants>
