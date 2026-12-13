import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const thinkingSelectorVariants = cva(
  "flex w-full flex-col rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "p-4 shadow-[var(--shadow-surface)] sm:p-5",
        quiet: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-3 text-sm",
        md: "gap-4 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

/* Provider accent: dot, selected ring and tab underline tones. */
export const thinkingSelectorProviderVariants = cva("", {
  variants: {
    tone: {
      anthropic: "bg-rx-orange",
      openai: "bg-rx-emerald",
      google: "bg-rx-sky",
      xai: "bg-rx-violet",
      mistral: "bg-rx-amber",
      deepseek: "bg-rx-cyan",
      qwen: "bg-rx-violet",
      groq: "bg-rx-orange",
      cohere: "bg-rx-rose",
      perplexity: "bg-rx-emerald",
      meta: "bg-rx-sky",
    },
  },
  defaultVariants: { tone: "anthropic" },
})

export const thinkingSelectorRowVariants = cva(
  "flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left outline-none transition-[border-color,background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
  {
    variants: {
      selected: {
        true: "border-brand/60 bg-brand/10 shadow-[0_0_0_1px_var(--brand),0_0_18px_-6px_var(--brand)]",
        false: "border-border/35 bg-background/40 hover:border-border/60 hover:bg-accent/60",
      },
    },
    defaultVariants: { selected: false },
  },
)

/* One segment of the thinking-depth meter. The overshoot bezier gives the
   fill a springy pop instead of a flat fade. */
export const thinkingSelectorMeterVariants = cva(
  "w-full rounded-[2px] transition-[background-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none",
  {
    variants: {
      filled: {
        true: "bg-brand shadow-[0_0_6px_var(--brand)]",
        false: "bg-foreground/10 shadow-none",
      },
    },
    defaultVariants: { filled: false },
  },
)

export type ThinkingSelectorVariantProps = VariantProps<typeof thinkingSelectorVariants>
export type ThinkingSelectorProviderVariantProps = VariantProps<typeof thinkingSelectorProviderVariants>
export type ThinkingSelectorRowVariantProps = VariantProps<typeof thinkingSelectorRowVariants>
export type ThinkingSelectorMeterVariantProps = VariantProps<typeof thinkingSelectorMeterVariants>
