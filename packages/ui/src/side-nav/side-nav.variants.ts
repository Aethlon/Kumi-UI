import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte vertical shell, hairline edge, eased width tween. */
export const sideNavVariants = cva(
  "flex h-full flex-col bg-card text-foreground transition-[width] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-r border-border/35",
        quiet: "border-r border-transparent bg-transparent",
      },
      size: {
        sm: "w-52",
        md: "w-60",
        lg: "w-72",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const sideNavItemVariants = cva(
  "relative inline-flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-normal whitespace-nowrap text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 hover:bg-muted/60 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] active:bg-muted motion-reduce:transition-none motion-reduce:active:scale-100 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-[var(--ease-snappy)] hover:[&_svg]:scale-110",
  {
    variants: {
      active: {
        true: "bg-muted text-foreground before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-full before:bg-brand before:content-['']",
        false: "",
      },
    },
    defaultVariants: { active: false },
  },
)

export const sideNavSectionLabelVariants = cva(
  "px-2.5 pt-3 pb-1 font-dotmatrix text-xs font-normal tracking-wide whitespace-nowrap text-muted-foreground uppercase",
)

export type SideNavVariantProps = VariantProps<typeof sideNavVariants>
export type SideNavItemVariantProps = VariantProps<typeof sideNavItemVariants>
export type SideNavSectionLabelVariantProps = VariantProps<
  typeof sideNavSectionLabelVariants
>
