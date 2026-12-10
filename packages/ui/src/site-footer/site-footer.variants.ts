import { cva, type VariantProps } from "class-variance-authority"

export const siteFooterVariants = cva("w-full min-w-0 text-foreground", {
  variants: {
    variant: {
      default: "border-t border-border/35 bg-background",
      bordered: "rounded-2xl border border-border/35 bg-card",
      bare: "border-t border-transparent bg-background",
    },
    size: {
      sm: "px-4 py-6 sm:px-6",
      md: "px-4 py-10 sm:px-6",
      lg: "px-4 py-12 sm:px-6",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export const siteFooterLinkVariants = cva(
  "inline-flex items-center gap-1 rounded-md text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      active: {
        true: "text-brand",
        false: "text-muted-foreground hover:text-foreground",
      },
    },
    defaultVariants: { active: false },
  },
)

export type SiteFooterVariantProps = VariantProps<typeof siteFooterVariants>
export type SiteFooterLinkVariantProps = VariantProps<typeof siteFooterLinkVariants>
