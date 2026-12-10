import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: labelled specimen panel. Outer frame is rounded-2xl with a
   hairline /35 rule; the header strip carries the dotmatrix index chip. */
export const specimenFrameVariants = cva(
  "flex min-w-0 flex-col overflow-hidden rounded-2xl border text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        quiet: "border-border/25 bg-background",
        muted: "border-border/35 bg-muted/40",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export const specimenFrameBodyVariants = cva("flex min-w-0 flex-1 flex-col", {
  variants: {
    size: {
      sm: "gap-2.5 p-3",
      default: "gap-3 p-4",
      lg: "gap-4 p-5",
    },
  },
  defaultVariants: { size: "default" },
})

export type SpecimenFrameVariantProps = VariantProps<typeof specimenFrameVariants>
export type SpecimenFrameBodyVariantProps = VariantProps<
  typeof specimenFrameBodyVariants
>
