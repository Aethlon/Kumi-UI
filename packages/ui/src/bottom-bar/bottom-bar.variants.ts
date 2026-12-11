import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte surface, hairline top border, eased transitions. */
export const bottomBarVariants = cva(
  "w-full bg-background text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-t border-border/35",
        muted: "border-t border-border/35 bg-muted/60",
        quiet: "border-t border-transparent bg-transparent",
      },
      position: {
        fixed: "fixed inset-x-0 bottom-0 z-50",
        sticky: "sticky bottom-0 z-40",
        static: "relative",
      },
      size: {
        sm: "px-3 sm:px-4",
        md: "px-4 sm:px-6",
        lg: "px-4 sm:px-8",
      },
    },
    defaultVariants: { variant: "default", position: "fixed", size: "md" },
  },
)

export const bottomBarInnerVariants = cva(
  "mx-auto flex w-full max-w-7xl items-center gap-3",
  {
    variants: {
      size: {
        sm: "h-11",
        md: "h-14",
        lg: "h-16",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const bottomBarItemVariants = cva(
  "inline-flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg px-3 py-1 text-xs font-normal whitespace-nowrap outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:bg-accent/60 focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      active: {
        true: "bg-muted text-foreground",
        false: "text-muted-foreground hover:bg-accent/60 hover:text-foreground active:bg-accent",
      },
    },
    defaultVariants: { active: false },
  },
)

export type BottomBarVariantProps = VariantProps<typeof bottomBarVariants>
export type BottomBarItemVariantProps = VariantProps<typeof bottomBarItemVariants>
