import { cva, type VariantProps } from "class-variance-authority"

/* Footer for a single section: note, dotmatrix meta, actions, links slot. */
export const sectionFooterVariants = cva(
  "w-full text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      surface: {
        default: "border-t border-border/35",
        muted: "rounded-lg border border-border/35 bg-muted/50 px-3 py-3",
        borderless: "border-transparent",
      },
      size: {
        sm: "py-2",
        md: "py-3",
      },
    },
    defaultVariants: { surface: "default", size: "md" },
  },
)

export const sectionFooterContentVariants = cva("flex w-full flex-wrap items-center gap-3", {
  variants: {
    align: {
      start: "justify-start",
      between: "justify-between",
      center: "justify-center text-center",
    },
  },
  defaultVariants: { align: "between" },
})

export type SectionFooterVariantProps = VariantProps<typeof sectionFooterVariants>
export type SectionFooterContentVariantProps = VariantProps<typeof sectionFooterContentVariants>
