import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: semantic surfaces, hairline borders, eased snappy tweens. */
export const templateGalleryVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-border/35 bg-card p-3 text-sm font-normal text-card-foreground transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none sm:p-4",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent p-0 sm:p-0",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export const templateGalleryCardVariants = cva(
  "relative flex h-full min-h-11 w-full min-w-0 flex-col gap-2 rounded-lg border p-3 text-left font-normal outline-none transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:active:scale-100",
  {
    variants: {
      selected: {
        true: "border-brand/60 bg-accent text-accent-foreground shadow-[var(--shadow-surface)]",
        false: "border-border/35 bg-background text-foreground hover:border-border/60 hover:bg-muted/40",
      },
    },
    defaultVariants: { selected: false },
  },
)

export type TemplateGalleryVariantProps = VariantProps<typeof templateGalleryVariants>
export type TemplateGalleryCardVariantProps = VariantProps<typeof templateGalleryCardVariants>
