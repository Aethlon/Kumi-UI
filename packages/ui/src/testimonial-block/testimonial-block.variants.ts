import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no raw primitives, no bold type. */
export const testimonialBlockVariants = cva("flex w-full flex-col gap-6 text-foreground")

export const testimonialBlockGridVariants = cva("grid w-full items-stretch gap-4", {
  variants: {
    layout: {
      grid: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      list: "grid-cols-1",
    },
    columns: {
      "1": "grid-cols-1 sm:grid-cols-1 lg:grid-cols-1",
      "2": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2",
      "3": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    },
  },
  compoundVariants: [
    {
      layout: "list",
      class: "sm:grid-cols-1 lg:grid-cols-1",
    },
  ],
  defaultVariants: { layout: "grid", columns: "3" },
})

export const testimonialBlockCardVariants = cva(
  "m-0 flex h-full flex-col gap-4 rounded-2xl border border-border/35 bg-card p-5 text-sm font-normal text-foreground shadow-[var(--shadow-surface)] transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none",
  {
    variants: {
      highlighted: {
        true: "border-brand/60 bg-muted/45",
        false: "",
      },
    },
    defaultVariants: { highlighted: false },
  },
)

export type TestimonialBlockGridVariantProps = VariantProps<typeof testimonialBlockGridVariants>
export type TestimonialBlockCardVariantProps = VariantProps<typeof testimonialBlockCardVariants>
