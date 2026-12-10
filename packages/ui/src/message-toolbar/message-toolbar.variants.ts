import { cva, type VariantProps } from "class-variance-authority"

/* Persistent strip attached to the bottom edge of a message bubble. */
export const messageToolbarVariants = cva(
  "flex w-full max-w-full min-w-0 flex-wrap items-center gap-1 rounded-b-2xl border border-border/35 bg-muted/40 font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        muted: "bg-muted/60",
        quiet: "border-transparent bg-transparent",
      },
      size: {
        sm: "px-1.5 py-1",
        md: "px-2 py-1.5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type MessageToolbarVariantProps = VariantProps<typeof messageToolbarVariants>
