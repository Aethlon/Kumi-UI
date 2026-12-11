import { cva, type VariantProps } from "class-variance-authority"

export const chatRoomVariants = cva(
  "flex h-full min-h-0 w-full min-w-0 flex-col transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
  variants: {
    variant: {
      framed:
        "overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)]",
      plain: "",
    },
  },
  defaultVariants: {
    variant: "framed",
  },
})

export type ChatRoomVariantProps = VariantProps<typeof chatRoomVariants>
