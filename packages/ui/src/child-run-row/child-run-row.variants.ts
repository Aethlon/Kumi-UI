import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const childRunRowVariants = cva(
  "flex min-w-0 items-center gap-2.5 rounded-lg font-normal text-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "bg-muted/35 hover:bg-muted/55",
        quiet: "bg-transparent hover:bg-muted/40",
      },
      size: {
        sm: "min-h-9 px-2 py-1.5 text-xs",
        md: "min-h-11 px-2.5 py-2 text-sm",
        lg: "min-h-12 px-3 py-2.5 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ChildRunRowVariantProps = VariantProps<typeof childRunRowVariants>
