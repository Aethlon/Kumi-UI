import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: boxless muted-inline hint. No fill, no border - a quiet line
   that sits under a field or beside a label (vs Note/Tip boxed callouts). */
export const hintVariants = cva(
  "flex min-w-0 items-start gap-1.5 font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "text-muted-foreground",
        plain: "text-foreground/70",
      },
      size: {
        sm: "text-xs",
        default: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type HintVariantProps = VariantProps<typeof hintVariants>
