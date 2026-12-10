import { cva, type VariantProps } from "class-variance-authority"

export const quickEditorVariants = cva(
  "flex w-full min-w-0 flex-wrap items-center gap-1.5 rounded-lg border border-border/35 bg-card p-1.5 text-foreground transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-within:border-foreground/25",
  {
    variants: {
      variant: {
        default: "",
        flush: "border-transparent bg-transparent p-0 focus-within:border-transparent",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type QuickEditorVariantProps = VariantProps<typeof quickEditorVariants>
