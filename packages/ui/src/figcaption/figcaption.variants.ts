import { cva, type VariantProps } from "class-variance-authority"

export const figcaptionVariants = cva(
  "flex w-full min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-xs font-normal text-pretty transition-[color,opacity] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:transition-none motion-reduce:animate-none",
  {
    variants: {
      variant: {
        default: "text-muted-foreground",
        quiet: "text-muted-foreground/80",
      },
      align: {
        start: "justify-start text-left",
        center: "justify-center text-center",
        end: "justify-end text-right",
      },
    },
    defaultVariants: { variant: "default", align: "start" },
  },
)

export type FigcaptionVariantProps = VariantProps<typeof figcaptionVariants>
