import { cva, type VariantProps } from "class-variance-authority"

export const editLastMessageVariants = cva(
  "flex w-full min-w-0 flex-col gap-1.5 rounded-lg border border-border/35 bg-card px-3 py-2 text-foreground transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        compact: "px-2 py-1.5",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type EditLastMessageVariantProps = VariantProps<typeof editLastMessageVariants>
