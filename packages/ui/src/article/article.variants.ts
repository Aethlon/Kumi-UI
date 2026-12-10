import { cva, type VariantProps } from "class-variance-authority"

export const articleVariants = cva(
  "w-full min-w-0 rounded-2xl border text-card-foreground transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default:
          "border-border/35 bg-card shadow-[var(--shadow-surface)] focus-within:border-border/60",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "p-4",
        default: "p-5 sm:p-6",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ArticleVariantProps = VariantProps<typeof articleVariants>
