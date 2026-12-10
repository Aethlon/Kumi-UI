import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: fallback tone for a person in the stack. Matte semantic
   rx tints at 15% keep initials vivid without rainbow chrome. */
export const avatarStackFallbackVariants = cva(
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

export type AvatarStackFallbackVariantProps = VariantProps<
  typeof avatarStackFallbackVariants
>
