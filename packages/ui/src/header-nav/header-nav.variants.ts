import { cva, type VariantProps } from "class-variance-authority"

export const headerNavVariants = cva("items-center", {
  variants: {
    collapse: {
      true: "hidden md:flex",
      false: "flex",
    },
  },
  defaultVariants: { collapse: true },
})

export const headerNavLinkVariants = cva(
  "inline-flex items-center justify-center gap-1.5 rounded-lg text-sm font-normal whitespace-nowrap transition-[background-color,color,text-decoration-color] duration-200 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 focus-visible:ring-3 focus-visible:ring-ring/50 active:underline motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        underline:
          "px-1 py-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline",
        pill: "px-2.5 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground",
        quiet: "px-2.5 py-1.5 text-muted-foreground hover:text-foreground",
      },
      size: {
        sm: "h-7 px-2 text-xs",
        md: "h-8",
        lg: "h-9",
      },
      active: {
        true: "text-brand",
        false: "",
      },
    },
    compoundVariants: [
      { variant: "pill", active: true, class: "bg-muted text-brand hover:text-brand" },
      { variant: "underline", active: true, class: "text-brand underline hover:text-brand" },
      {
        variant: "quiet",
        active: true,
        class: "text-brand underline underline-offset-4 hover:text-brand",
      },
    ],
    defaultVariants: { variant: "underline", size: "md", active: false },
  },
)

export type HeaderNavVariantProps = VariantProps<typeof headerNavVariants>
export type HeaderNavLinkVariantProps = VariantProps<typeof headerNavLinkVariants>
