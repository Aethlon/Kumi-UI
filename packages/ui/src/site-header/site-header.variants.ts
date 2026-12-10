import { cva, type VariantProps } from "class-variance-authority"

export const siteHeaderVariants = cva("w-full min-w-0 text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", {
  variants: {
    variant: {
      default: "border-b border-border/35 bg-background",
      bordered: "rounded-2xl border border-border/35 bg-card",
      bare: "border-b border-transparent bg-background",
    },
    sticky: {
      true: "sticky top-0 z-40",
      false: "relative",
    },
    size: {
      sm: "[&_[data-slot=site-header-bar]]:h-12",
      md: "[&_[data-slot=site-header-bar]]:h-14",
      lg: "[&_[data-slot=site-header-bar]]:h-16",
    },
  },
  defaultVariants: { variant: "default", sticky: true, size: "md" },
})

export type SiteHeaderVariantProps = VariantProps<typeof siteHeaderVariants>
