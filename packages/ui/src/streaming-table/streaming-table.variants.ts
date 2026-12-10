import { cva, type VariantProps } from "class-variance-authority"

/* Matte card well with a single /35 hairline; density via descendant padding. */
export const streamingTableVariants = cva(
  "w-full max-w-full overflow-x-auto rounded-lg border border-border/35 bg-card text-sm font-normal text-foreground shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "[&_th]:px-2.5 [&_th]:py-1.5 [&_td]:px-2.5 [&_td]:py-1.5",
        md: "[&_th]:px-3 [&_th]:py-2 [&_td]:px-3 [&_td]:py-2.5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type StreamingTableVariantProps = VariantProps<typeof streamingTableVariants>
