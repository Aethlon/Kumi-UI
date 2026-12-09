import { cva, type VariantProps } from "class-variance-authority"

/* Toolbar density only; tool buttons themselves are shipped Button variants. */
export const imageEditorBarVariants = cva(
  "flex w-full min-w-0 flex-wrap items-center gap-1.5 rounded-2xl border border-border/35 bg-card p-2 text-sm font-normal text-foreground shadow-[var(--shadow-surface)]",
  {
    variants: {
      density: {
        default: "gap-1.5 p-2",
        compact: "gap-1 p-1.5",
      },
    },
    defaultVariants: { density: "default" },
  },
)

export type ImageEditorBarVariantProps = VariantProps<
  typeof imageEditorBarVariants
>
