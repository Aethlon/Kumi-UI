import { cva, type VariantProps } from "class-variance-authority"

export const diffStatBarVariants = cva(
  "inline-flex w-full items-center gap-3 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "text-muted-foreground",
      },
      size: {
        sm: "gap-2",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type DiffStatBarVariantProps = VariantProps<typeof diffStatBarVariants>
