import { cva, type VariantProps } from "class-variance-authority"

import type { MuteDuration } from "./mute-toggle.types"

/** Ordered mute durations offered by the select and the example cycler. */
export const MUTE_DURATIONS: MuteDuration[] = ["15m", "1h", "8h", "24h", "always"]

/* Tokens only: quiet pill shell for the muted state. */
export const muteToggleVariants = cva(
  "inline-flex min-w-0 items-center gap-1.5 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-full border border-border/35 bg-card py-1 pr-1.5 pl-2.5",
        quiet: "rounded-lg px-1 py-0.5",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type MuteToggleVariantProps = VariantProps<typeof muteToggleVariants>
