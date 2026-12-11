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
  "inline-flex min-h-11 items-center gap-1.5 rounded-md font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 focus-visible:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-7 [&_svg]:size-3.5 [&_svg]:shrink-0",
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
