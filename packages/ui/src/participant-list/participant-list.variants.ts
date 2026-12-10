import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte panel, quiet rows and tonal fallbacks. */
export const participantListVariants = cva(
  "flex w-full min-w-0 flex-col gap-1 rounded-2xl border border-border/35 bg-card p-2 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const participantListRowVariants = cva(
  "flex min-w-0 items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent/60 motion-reduce:transition-none",
  {
    variants: {
      size: {
        sm: "py-1",
        md: "",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const participantListFallbackVariants = cva(
  "font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        neutral: "bg-muted text-muted-foreground",
        brand: "bg-brand/15 text-brand",
        emerald: "bg-rx-emerald/15 text-rx-emerald",
        amber: "bg-rx-amber/15 text-rx-amber",
        rose: "bg-rx-rose/15 text-rx-rose",
        sky: "bg-rx-sky/15 text-rx-sky",
        violet: "bg-rx-violet/15 text-rx-violet",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
)

export type ParticipantListVariantProps = VariantProps<typeof participantListVariants>
export type ParticipantListRowVariantProps = VariantProps<typeof participantListRowVariants>
export type ParticipantListFallbackVariantProps = VariantProps<typeof participantListFallbackVariants>
