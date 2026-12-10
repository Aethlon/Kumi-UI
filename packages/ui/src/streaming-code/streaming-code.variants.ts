import { cva, type VariantProps } from "class-variance-authority"

/* Matte code well; type size scales the inner pre. */
export const streamingCodeVariants = cva(
  "w-full max-w-full overflow-hidden rounded-lg border border-border/35 bg-card text-foreground shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "[&_pre]:text-xs",
        md: "[&_pre]:text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type StreamingCodeVariantProps = VariantProps<typeof streamingCodeVariants>
