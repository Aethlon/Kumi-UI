import { cva, type VariantProps } from "class-variance-authority"

export const mobileNavVariants = cva(
  "w-full min-w-0 text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        bar: "border-t border-border/35 bg-background",
        floating: "rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)]",
        bare: "bg-transparent",
      },
      fixed: {
        true: "fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)]",
        false: "",
      },
      collapse: {
        true: "md:hidden",
        false: "",
      },
    },
    defaultVariants: { variant: "bar", fixed: false, collapse: true },
  },
)

export const mobileNavLinkVariants = cva(
  "relative flex min-w-0 flex-1 flex-col items-center justify-center rounded-lg font-normal whitespace-nowrap outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] pointer-coarse:min-h-11 active:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none [&_svg]:shrink-0",
  {
    variants: {
      size: {
        sm: "gap-0.5 px-2 py-1.5 text-xs [&_svg]:size-4",
        md: "gap-1 px-3 py-2 text-xs [&_svg]:size-5",
        lg: "gap-1 px-4 py-2.5 text-sm [&_svg]:size-5",
      },
      active: {
        true: "text-brand",
        false: "text-muted-foreground hover:text-foreground",
      },
    },
    defaultVariants: { size: "md", active: false },
  },
)

export type MobileNavVariantProps = VariantProps<typeof mobileNavVariants>
export type MobileNavLinkVariantProps = VariantProps<typeof mobileNavLinkVariants>
