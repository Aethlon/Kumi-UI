import { cva, type VariantProps } from "class-variance-authority"

/* Matte tree surface: hairline ring, flat card, no shadow mud. */
export const fileTreeNavVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card p-1.5 shadow-[var(--shadow-surface)] transition-colors duration-150 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "text-xs",
        default: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type FileTreeNavVariantProps = VariantProps<typeof fileTreeNavVariants>
