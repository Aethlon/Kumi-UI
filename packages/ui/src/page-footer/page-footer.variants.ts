import { cva, type VariantProps } from "class-variance-authority"

/* Bottom band of a page: summary, meta, actions, pagination/links slot. */
export const pageFooterVariants = cva(
  "w-full border-t border-border/35 text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      surface: {
        default: "bg-background",
        muted: "bg-muted/50",
        borderless: "border-transparent bg-transparent",
      },
      size: {
        sm: "px-4 py-3 sm:px-6",
        md: "px-4 py-5 sm:px-6 sm:py-6",
      },
    },
    defaultVariants: { surface: "default", size: "md" },
  },
)

export const pageFooterContentVariants = cva("flex w-full flex-wrap items-center gap-3", {
  variants: {
    align: {
      start: "justify-start",
      between: "justify-between",
      center: "justify-center text-center",
    },
  },
  defaultVariants: { align: "between" },
})

export type PageFooterVariantProps = VariantProps<typeof pageFooterVariants>
export type PageFooterContentVariantProps = VariantProps<typeof pageFooterContentVariants>
