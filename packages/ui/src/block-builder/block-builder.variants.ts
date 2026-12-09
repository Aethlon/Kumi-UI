import { cva, type VariantProps } from "class-variance-authority"

export const blockBuilderVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        plain: "border-transparent bg-transparent shadow-none",
      },
      size: {
        default: "p-3 sm:p-4",
        sm: "p-2.5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export const blockBuilderCanvasVariants = cva(
  "mx-auto w-full min-w-0 rounded-lg border border-border/35 bg-background p-2 shadow-[var(--shadow-surface)] transition-[max-width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none sm:p-3",
  {
    variants: {
      device: {
        desktop: "max-w-2xl",
        mobile: "max-w-[390px]",
      },
    },
    defaultVariants: { device: "desktop" },
  },
)

export const blockBuilderPlaceholderVariants = cva(
  "flex min-w-0 flex-1 items-center gap-2 overflow-hidden rounded-lg border border-border/35 bg-muted/50 px-2.5 py-2 transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      type: {
        hero: "min-h-16",
        features: "min-h-12",
        pricing: "min-h-12",
        cta: "min-h-10",
      },
      visible: {
        true: "opacity-100",
        false: "opacity-60",
      },
    },
    defaultVariants: { type: "hero", visible: true },
  },
)

export type BlockBuilderVariantProps = VariantProps<typeof blockBuilderVariants>
export type BlockBuilderCanvasVariantProps = VariantProps<typeof blockBuilderCanvasVariants>
export type BlockBuilderPlaceholderVariantProps = VariantProps<
  typeof blockBuilderPlaceholderVariants
>
