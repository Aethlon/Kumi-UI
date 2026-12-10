import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte disc, tonal fallback plates, no bold. */
export const agentAvatarVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center font-normal transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      size: {
        xs: "size-6 text-[0.6rem]",
        sm: "size-7 text-xs",
        md: "size-9 text-sm",
        lg: "size-11 text-sm",
        xl: "size-14 text-base",
      },
    },
    defaultVariants: { size: "md" },
  },
)

export const agentAvatarFallbackVariants = cva(
  "font-dotmatrix transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        auto: "bg-muted text-muted-foreground",
        mono: "bg-muted text-muted-foreground",
        sky: "bg-rx-sky/15 text-rx-sky",
        emerald: "bg-rx-emerald/15 text-rx-emerald",
        amber: "bg-rx-amber/15 text-rx-amber",
        rose: "bg-rx-rose/15 text-rx-rose",
        violet: "bg-rx-violet/15 text-rx-violet",
        cyan: "bg-rx-cyan/15 text-rx-cyan",
        orange: "bg-rx-orange/15 text-rx-orange",
      },
    },
    defaultVariants: { tone: "auto" },
  },
)

export type AgentAvatarVariantProps = VariantProps<typeof agentAvatarVariants>
export type AgentAvatarFallbackVariantProps = VariantProps<typeof agentAvatarFallbackVariants>
