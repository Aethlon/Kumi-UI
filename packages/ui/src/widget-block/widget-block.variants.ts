import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. Hover is brightness only —
   no lift, no scale, no glow — so a dashboard grid never wobbles. */
export const widgetBlockVariants = cva(
  "group/widget-block flex w-full max-w-full flex-col overflow-hidden rounded-2xl border border-border/35 bg-card font-normal text-card-foreground shadow-[var(--shadow-surface)] transition-[filter,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:brightness-[1.03] focus-within:border-ring/60",
  {
    variants: {
      variant: {
        default: "",
        muted: "bg-muted/40",
      },
      size: {
        compact: "gap-2 p-3",
        default: "gap-3 p-4",
        wide: "gap-4 p-4 sm:p-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export const widgetBlockIconTileVariants = cva(
  "grid shrink-0 place-items-center rounded-lg border border-border/35 bg-muted/50 text-brand [&_svg]:shrink-0",
  {
    variants: {
      size: {
        compact: "size-7 [&_svg]:size-3.5",
        default: "size-8 [&_svg]:size-4",
        wide: "size-9 [&_svg]:size-4",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export const widgetBlockFooterVariants = cva(
  "flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border/35 font-dotmatrix text-xs font-normal text-muted-foreground",
  {
    variants: {
      size: {
        compact: "pt-2",
        default: "pt-2.5",
        wide: "pt-3",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export const widgetBlockStatusDotVariants = cva(
  "size-2 shrink-0 rounded-full",
  {
    variants: {
      tone: {
        live: "animate-pulse bg-rx-emerald motion-reduce:animate-none",
        ok: "bg-rx-emerald",
        warn: "bg-rx-amber",
        error: "bg-rx-rose",
        idle: "bg-muted-foreground/40",
      },
    },
    defaultVariants: { tone: "ok" },
  },
)

export type WidgetBlockVariantProps = VariantProps<typeof widgetBlockVariants>
export type WidgetBlockIconTileVariantProps = VariantProps<
  typeof widgetBlockIconTileVariants
>
export type WidgetBlockFooterVariantProps = VariantProps<
  typeof widgetBlockFooterVariants
>
export type WidgetBlockStatusDotVariantProps = VariantProps<
  typeof widgetBlockStatusDotVariants
>
