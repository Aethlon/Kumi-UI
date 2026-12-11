import { cva, type VariantProps } from "class-variance-authority"

export const inputAdornmentVariants = cva(
  "group/input-adornment relative flex w-full min-w-0 items-center transition-[background-color,border-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [&>input]:flex-1",
  {
    variants: {
      size: {
        sm: "[&>input]:pl-8 [&>input]:pr-14 sm:[&>input]:pr-8",
        default: "[&>input]:pl-9 [&>input]:pr-14 sm:[&>input]:pr-9",
        lg: "[&>input]:pl-11 [&>input]:pr-14 sm:[&>input]:pr-11",
      },
      tone: {
        default: "text-muted-foreground",
        foreground: "text-foreground",
      },
    },
    defaultVariants: { size: "default", tone: "default" },
  },
)

export const inputAdornmentSlotVariants = cva(
  "pointer-events-none absolute inset-y-0 flex items-center gap-1.5 text-sm font-normal select-none [&>button]:pointer-events-auto [&>svg]:size-4 [&>svg]:shrink-0 transition-[color,opacity] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none group-focus-within/input-adornment:text-foreground",
  {
    variants: {
      position: {
        start: "left-0 pl-3",
        end: "right-0 pr-3",
      },
    },
    defaultVariants: { position: "start" },
  },
)

export type InputAdornmentVariantProps = VariantProps<typeof inputAdornmentVariants>
export type InputAdornmentSlotVariantProps = VariantProps<typeof inputAdornmentSlotVariants>
