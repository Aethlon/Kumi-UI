import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte surfaces, hairline borders, no gradients, no bold. */
export const heroBlockVariants = cva(
  "s02-reveal flex w-full flex-col gap-5 rounded-2xl border border-border/35 bg-card px-5 py-10 font-normal text-foreground shadow-[var(--shadow-card)] sm:gap-6 sm:px-10 sm:py-14",
  {
    variants: {
      align: {
        left: "items-start text-left",
        center: "items-center text-center",
      },
    },
    defaultVariants: { align: "center" },
  },
)

export const heroBlockHeadingVariants = cva(
  "max-w-[22ch] text-4xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl",
  {
    variants: {
      align: {
        left: "text-left",
        center: "text-center",
      },
    },
    defaultVariants: { align: "center" },
  },
)

export const heroBlockSubcopyVariants = cva(
  "max-w-[58ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg",
  {
    variants: {
      align: {
        left: "text-left",
        center: "text-center",
      },
    },
    defaultVariants: { align: "center" },
  },
)

export const heroBlockActionsVariants = cva(
  "flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:flex-wrap",
  {
    variants: {
      align: {
        left: "items-stretch justify-start sm:items-center",
        center: "items-stretch justify-center sm:items-center",
      },
    },
    defaultVariants: { align: "center" },
  },
)

export const heroBlockMetaVariants = cva(
  "font-dotmatrix text-[0.65rem] leading-relaxed tracking-[0.14em] text-muted-foreground uppercase",
  {
    variants: {
      align: {
        left: "text-left",
        center: "text-center",
      },
    },
    defaultVariants: { align: "center" },
  },
)

export type HeroBlockVariantProps = VariantProps<typeof heroBlockVariants>

export type HeroBlockAlign = NonNullable<HeroBlockVariantProps["align"]>
