import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no shadows, no bold. */
export const sectionBlockVariants = cva(
  "w-full rounded-2xl border border-border/35 px-5 py-8 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none sm:px-8 sm:py-10",
  {
    variants: {
      surface: {
        default: "bg-background text-foreground",
        muted: "bg-muted/50 text-foreground",
        accent: "bg-accent/60 text-foreground",
      },
    },
    defaultVariants: { surface: "default" },
  },
)

export const sectionBlockHeaderVariants = cva("flex w-full flex-col gap-3", {
  variants: {
    align: {
      start: "items-start text-left",
      center: "items-center text-center",
    },
  },
  defaultVariants: { align: "start" },
})

export type SectionBlockVariantProps = VariantProps<typeof sectionBlockVariants>
export type SectionBlockHeaderVariantProps = VariantProps<typeof sectionBlockHeaderVariants>
