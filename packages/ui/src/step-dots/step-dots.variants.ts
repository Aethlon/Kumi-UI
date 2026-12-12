import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const stepDotsVariants = cva(
  "flex flex-col rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "p-5 shadow-[var(--shadow-surface)] sm:p-6",
        quiet: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "text-sm",
        md: "text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

/* One dot in a step's three-dot column. `tone` is internal per-step styling:
   emerald for completed steps, brand violet for the current step, and the
   faint track tone for upcoming steps. */
export const stepDotsDotVariants = cva(
  "rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        done: "bg-rx-emerald",
        current: "bg-brand shadow-[0_0_5px_var(--brand)]",
        upcoming: "bg-foreground/15",
      },
      size: {
        sm: "size-1",
        md: "size-1.5",
      },
    },
    defaultVariants: { tone: "upcoming", size: "md" },
  },
)

export type StepDotsVariantProps = VariantProps<typeof stepDotsVariants>
export type StepDotsDotVariantProps = VariantProps<typeof stepDotsDotVariants>
