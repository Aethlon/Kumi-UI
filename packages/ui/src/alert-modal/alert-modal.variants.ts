import { cva, type VariantProps } from "class-variance-authority"

/* Tone tints the header media icon. Reactive hues are purposeful signals. */
export const alertModalVariants = cva("", {
  variants: {
    tone: {
      info: "text-rx-sky",
      success: "text-rx-emerald",
      warning: "text-rx-amber",
      destructive: "text-destructive",
    },
  },
  defaultVariants: { tone: "info" },
})

export type AlertModalVariantProps = VariantProps<typeof alertModalVariants>
