import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline ring, no palette utilities.
   Anchored hint: menu-style entrance, faster exit, driven by the Base UI
   popover's `data-open` / `data-closed` state. */
export const coachMarkVariants = cva(
  "relative rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-surface)] data-open:s02-menu-in data-closed:s02-menu-out data-open:[animation-timing-function:var(--ease-spring)] data-closed:[animation-timing-function:var(--ease-exit)] motion-reduce:animate-none",
  {
    variants: {
      variant: {
        default: "",
        brand: "border-brand/45",
      },
      size: {
        sm: "w-64 max-w-[calc(100vw-1.5rem)] p-3",
        md: "w-72 max-w-[calc(100vw-1.5rem)] p-3.5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type CoachMarkVariantProps = VariantProps<typeof coachMarkVariants>
