import { cva, type VariantProps } from "class-variance-authority"

export const navItemVariants = cva(
  "group/nav-item relative flex min-h-11 w-full min-w-0 touch-manipulation items-center gap-2.5 rounded-lg text-left text-sm font-normal transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "px-2.5 py-2 text-muted-foreground hover:bg-muted hover:text-foreground active:bg-accent",
        quiet:
          "px-2.5 py-2 text-muted-foreground hover:text-foreground active:bg-accent/60",
        inset:
          "px-2.5 py-2 text-muted-foreground hover:bg-accent hover:text-foreground active:bg-accent",
      },
      size: {
        sm: "gap-2 px-2 py-1.5 text-xs [&_svg]:size-3.5",
        md: "",
        lg: "gap-3 px-3 py-2.5",
      },
      active: {
        true: "bg-muted font-normal text-foreground hover:text-foreground",
        false: "",
      },
    },
    defaultVariants: { variant: "default", size: "md", active: false },
  },
)

export type NavItemVariantProps = VariantProps<typeof navItemVariants>
