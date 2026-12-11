import { cva, type VariantProps } from "class-variance-authority"

export const navLinkVariants = cva(
  "group/nav-link relative inline-flex min-h-11 touch-manipulation items-center justify-center gap-1.5 rounded-lg text-sm font-normal whitespace-nowrap transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:min-h-0 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "px-2.5 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground active:bg-accent",
        underline:
          "px-1 py-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline active:text-foreground",
        pill: "rounded-lg px-2.5 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground active:bg-accent",
      },
      size: {
        sm: "h-7 px-2 text-xs",
        md: "h-8",
        lg: "h-9",
      },
      active: {
        true: "text-foreground",
        false: "",
      },
    },
    compoundVariants: [
      { variant: "default", active: true, class: "bg-muted text-foreground hover:text-foreground" },
      { variant: "pill", active: true, class: "bg-muted text-foreground hover:text-foreground" },
      { variant: "underline", active: true, class: "text-foreground underline hover:text-foreground" },
    ],
    defaultVariants: { variant: "default", size: "md", active: false },
  },
)

export type NavLinkVariantProps = VariantProps<typeof navLinkVariants>
