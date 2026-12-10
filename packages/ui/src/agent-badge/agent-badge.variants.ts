import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: dotmatrix telemetry badge, tonal rx washes, no bold. */
export const agentBadgeVariants = cva(
  "shrink-0 font-dotmatrix tracking-wide whitespace-nowrap transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        neutral: "bg-muted/60 text-muted-foreground ring-1 ring-border/35",
        brand: "bg-brand/12 text-brand ring-1 ring-brand/30",
        sky: "bg-rx-sky/12 text-rx-sky ring-1 ring-rx-sky/30",
        emerald: "bg-rx-emerald/12 text-rx-emerald ring-1 ring-rx-emerald/25",
        amber: "bg-rx-amber/12 text-rx-amber ring-1 ring-rx-amber/30",
        rose: "bg-rx-rose/12 text-rx-rose ring-1 ring-rx-rose/30",
        violet: "bg-rx-violet/12 text-rx-violet ring-1 ring-rx-violet/30",
        cyan: "bg-rx-cyan/12 text-rx-cyan ring-1 ring-rx-cyan/30",
        orange: "bg-rx-orange/12 text-rx-orange ring-1 ring-rx-orange/30",
      },
      size: {
        sm: "px-1.5 py-px text-[0.6rem]",
        md: "px-2 py-0.5 text-[0.65rem]",
      },
    },
    defaultVariants: { tone: "neutral", size: "md" },
  },
)

export type AgentBadgeVariantProps = VariantProps<typeof agentBadgeVariants>
