import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte card, one hairline, no palette utilities. */
export const keyFindingsVariants = cva(
  "w-full rounded-2xl border border-border/35 bg-card font-normal text-card-foreground shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "p-3",
        md: "p-4",
        lg: "p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const keyFindingSeverityVariants = cva(
  "gap-1 font-dotmatrix text-[0.65rem] tracking-wider uppercase",
  {
    variants: {
      severity: {
        critical: "bg-rx-rose/10 text-rx-rose",
        high: "bg-rx-orange/10 text-rx-orange",
        medium: "bg-rx-amber/10 text-rx-amber",
        low: "bg-rx-sky/10 text-rx-sky",
        info: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: { severity: "info" },
  },
)

export type KeyFindingsVariantProps = VariantProps<typeof keyFindingsVariants>
export type KeyFindingSeverityVariantProps = VariantProps<
  typeof keyFindingSeverityVariants
>
