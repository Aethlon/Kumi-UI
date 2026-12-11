import { cva } from "class-variance-authority"

/* Variant contract for banner: matte surfaces, brand tint only on the
   dedicated variant, destructive ink stays on the message text. */
export const bannerVariants = cva(
  "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-normal shadow-[var(--shadow-surface)] transition-[background-color,color,opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "bg-muted text-foreground",
        brand: "bg-brand/10 text-foreground",
        destructive: "bg-muted text-destructive",
      },
    },
    defaultVariants: { variant: "default" },
  },
)
