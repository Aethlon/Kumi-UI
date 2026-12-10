import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: root layout regions. `arrangement` places the centred column;
   side regions stack above the main column below `lg` so 390px keeps a
   single readable column. */
export const layoutVariants = cva(
  "s02-list-in flex w-full min-w-0 flex-col font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "bg-background",
        quiet: "bg-transparent",
        bordered:
          "overflow-hidden rounded-2xl border border-border/35 bg-card",
      },
      arrangement: {
        stacked: "",
        sidebar: "",
        "sidebar-right": "",
      },
    },
    defaultVariants: { variant: "default", arrangement: "stacked" },
  },
)

export const layoutMainVariants = cva("min-w-0 flex-1", {
  variants: {
    size: {
      sm: "p-3",
      default: "p-4",
      lg: "p-5 sm:p-6",
    },
  },
  defaultVariants: { size: "default" },
})

export type LayoutVariantProps = VariantProps<typeof layoutVariants>
export type LayoutMainVariantProps = VariantProps<typeof layoutMainVariants>
