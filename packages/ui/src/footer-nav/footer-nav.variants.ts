import { cva, type VariantProps } from "class-variance-authority"

export const footerNavVariants = cva("min-w-0", {
  variants: {
    layout: {
      columns: "grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4",
      inline: "flex flex-wrap items-center gap-x-5 gap-y-2",
      stacked: "flex flex-col gap-2",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-sm",
    },
  },
  defaultVariants: { layout: "columns", size: "md" },
})

export const footerNavLinkVariants = cva(
  "inline-flex items-center gap-1 rounded-md font-normal transition-colors duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none [&_svg]:size-3.5 [&_svg]:shrink-0",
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

export type FooterNavVariantProps = VariantProps<typeof footerNavVariants>
export type FooterNavLinkVariantProps = VariantProps<typeof footerNavLinkVariants>
