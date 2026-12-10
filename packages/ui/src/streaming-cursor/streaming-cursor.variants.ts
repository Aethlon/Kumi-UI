import { cva, type VariantProps } from "class-variance-authority"

/* Cursor shapes mirror the shipped StreamingText caret geometry. */
export const streamingCursorVariants = cva(
  "inline-block shrink-0 align-baseline transition-opacity duration-200 ease-[var(--ease-snappy)] select-none motion-reduce:transition-none",
  {
    variants: {
      cursor: {
        bar: "h-[1.05em] w-[2px] translate-y-[0.15em] rounded-full",
        block: "h-[1.05em] w-[0.55em] translate-y-[0.12em] rounded-[2px]",
        underline: "h-[2px] w-[0.6em] translate-y-[0.1em] rounded-full",
        dot: "size-[0.35em] translate-y-[-0.1em] rounded-full",
      },
      tone: {
        brand: "bg-brand",
        muted: "bg-muted-foreground",
        foreground: "bg-foreground",
      },
      size: {
        sm: "text-[0.8rem]",
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: { cursor: "bar", tone: "brand", size: "md" },
  },
)

export type StreamingCursorVariantProps = VariantProps<typeof streamingCursorVariants>
