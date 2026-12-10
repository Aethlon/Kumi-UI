import { cva, type VariantProps } from "class-variance-authority"

/* Section-level header (h2 by default): compact cousin of Page Header. */
export const sectionHeaderVariants = cva("w-full text-foreground", {
  variants: {
    surface: {
      default: "bg-transparent",
      muted: "rounded-lg bg-muted/50 px-3 py-3",
      card: "rounded-2xl border border-border/35 bg-card px-4 py-4",
    },
    size: {
      sm: "",
      md: "",
      lg: "",
    },
  },
  defaultVariants: { surface: "default", size: "md" },
})

export const sectionHeaderContentVariants = cva("flex w-full flex-col gap-2", {
  variants: {
    align: {
      start: "items-start text-left",
      center: "items-center text-center",
    },
  },
  defaultVariants: { align: "start" },
})

export type SectionHeaderVariantProps = VariantProps<typeof sectionHeaderVariants>
export type SectionHeaderContentVariantProps = VariantProps<typeof sectionHeaderContentVariants>
