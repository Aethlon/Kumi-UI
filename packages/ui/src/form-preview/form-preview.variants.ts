import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: semantic surfaces, hairline `/35` borders, crisp radii. */
export const formPreviewVariants = cva(
  "w-full rounded-2xl border border-border/35 bg-card p-4 text-foreground motion-safe:transition-colors duration-200 ease-[var(--ease-snappy)] sm:p-5",
  {
    variants: {
      density: {
        default: "",
        compact: "p-3 sm:p-4",
      },
    },
    defaultVariants: { density: "default" },
  },
)

export const formPreviewFieldVariants = cva("grid w-full min-w-0 gap-2", {
  variants: {
    layout: {
      stacked: "",
      inline: "min-h-11 grid-cols-[minmax(0,1fr)_auto] items-center gap-3",
    },
  },
  defaultVariants: { layout: "stacked" },
})

export const formPreviewSuccessVariants = cva(
  "w-full rounded-lg border border-border/35 bg-muted/35 p-4 motion-safe:transition-[opacity] duration-200 ease-[var(--ease-snappy)]",
)

export const formPreviewErrorVariants = cva(
  "text-sm font-normal text-destructive",
)

export type FormPreviewVariantProps = VariantProps<typeof formPreviewVariants>
