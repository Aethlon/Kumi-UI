import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const launchPlanVariants = cva(
  "flex w-full flex-col rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "rounded-none border-x-0 px-0 py-4 shadow-none",
        quiet: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-3 text-sm",
        md: "gap-4 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

/* Status pill tones. Not-started / in-progress render as plain text instead. */
export const launchPlanStatusVariants = cva(
  "inline-flex w-fit items-center rounded-full border px-2 py-0.5 text-[0.7rem] font-normal whitespace-nowrap",
  {
    variants: {
      tone: {
        done: "border-rx-emerald/40 bg-rx-emerald/15 text-rx-emerald",
        blocked: "border-rx-rose/40 bg-rx-rose/15 text-rx-rose",
        review: "border-rx-amber/40 bg-rx-amber/15 text-rx-amber",
      },
    },
    defaultVariants: { tone: "done" },
  },
)

export type LaunchPlanVariantProps = VariantProps<typeof launchPlanVariants>
export type LaunchPlanStatusVariantProps = VariantProps<typeof launchPlanStatusVariants>
