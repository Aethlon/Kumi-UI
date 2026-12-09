import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline border, no glass, no bold. */
export const aiFormBuilderVariants = cva(
  "flex w-full min-w-0 flex-col overflow-hidden rounded-2xl text-card-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border border-border/35 bg-card shadow-[var(--shadow-surface)]",
        quiet: "border border-border/25 bg-transparent shadow-none",
      },
      size: {
        sm: "text-sm",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type AiFormBuilderVariantProps = VariantProps<typeof aiFormBuilderVariants>
