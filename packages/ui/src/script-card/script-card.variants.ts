import { cva, type VariantProps } from "class-variance-authority"

export const scriptCardVariants = cva(
  "w-full min-w-0 overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        compact: "[&_[data-slot=script-card-lines]]:gap-1.5",
      },
      size: {
        default: "p-4",
        sm: "p-3",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export const scriptCardStatusVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-dotmatrix text-[0.625rem] tracking-wide uppercase",
  {
    variants: {
      status: {
        draft: "border-border/35 bg-muted/50 text-muted-foreground",
        review: "border-border/35 bg-secondary text-secondary-foreground",
        ready: "border-transparent bg-brand text-brand-foreground",
        shooting: "border-border/35 bg-secondary text-secondary-foreground",
      },
    },
    defaultVariants: { status: "draft" },
  },
)

export type ScriptCardVariantProps = VariantProps<typeof scriptCardVariants>
export type ScriptCardStatusVariantProps = VariantProps<typeof scriptCardStatusVariants>
