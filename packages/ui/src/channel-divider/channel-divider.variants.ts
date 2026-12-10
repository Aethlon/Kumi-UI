import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: hairline rules either side of the channel pill. */
export const channelDividerVariants = cva(
  "group/channel-divider flex w-full min-w-0 items-center gap-3 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "text-muted-foreground",
      },
      size: {
        sm: "text-xs",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const channelDividerLineVariants = cva("h-px min-w-0 flex-1 bg-border/35", {
  variants: { variant: { default: "", quiet: "bg-border/25" } },
  defaultVariants: { variant: "default" },
})

export type ChannelDividerVariantProps = VariantProps<typeof channelDividerVariants>
export type ChannelDividerLineVariantProps = VariantProps<typeof channelDividerLineVariants>
