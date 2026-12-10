import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: overlapping round icon chips. Ring in the page background
   separates neighbours; hover lifts one chip (eased, reduced-motion safe). */
export const iconStackVariants = cva(
  "inline-flex min-w-0 items-center -space-x-2 font-normal",
  {
    variants: {
      size: {
        sm: "text-xs",
        default: "text-sm",
        lg: "text-sm",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export const iconStackItemVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center rounded-full border border-border/35 bg-card text-muted-foreground ring-2 ring-background transition-[transform,background-color,color] duration-200 ease-[var(--ease-snappy)] hover:z-10 hover:-translate-y-0.5 hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-95 active:bg-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
  {
    variants: {
      size: {
        sm: "size-7 [&>svg]:size-3.5",
        default: "size-8 [&>svg]:size-4",
        lg: "size-10 [&>svg]:size-5",
      },
      tone: {
        neutral: "text-muted-foreground",
        brand: "text-brand",
        emerald: "text-rx-emerald",
        amber: "text-rx-amber",
        rose: "text-rx-rose",
        sky: "text-rx-sky",
        violet: "text-rx-violet",
      },
    },
    defaultVariants: { size: "default", tone: "neutral" },
  },
)

export type IconStackVariantProps = VariantProps<typeof iconStackVariants>
export type IconStackItemVariantProps = VariantProps<typeof iconStackItemVariants>
