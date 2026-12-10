import { cva, type VariantProps } from "class-variance-authority"

/* Bare meter by default; `boxed` adds the card shell. Size sets the width cap. */
export const scoreMeterVariants = cva(
  "flex w-full flex-col gap-1.5 transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        boxed: "rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)]",
      },
      size: {
        sm: "max-w-56",
        md: "max-w-72",
        lg: "max-w-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ScoreMeterVariantProps = VariantProps<typeof scoreMeterVariants>
