import { cva, type VariantProps } from "class-variance-authority"

export const sceneCardVariants = cva(
  "w-full min-w-0 overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        compact: "[&_[data-slot=scene-card-description]]:line-clamp-1",
      },
      size: {
        default: "p-4",
        sm: "p-3",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export const sceneCardStatusVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-dotmatrix text-[0.625rem] tracking-wide uppercase",
  {
    variants: {
      status: {
        planned: "border-border/35 bg-muted/50 text-muted-foreground",
        "in-progress": "border-border/35 bg-secondary text-secondary-foreground",
        complete: "border-transparent bg-brand text-brand-foreground",
        blocked: "border-transparent bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: { status: "planned" },
  },
)

export type SceneCardVariantProps = VariantProps<typeof sceneCardVariants>
export type SceneCardStatusVariantProps = VariantProps<typeof sceneCardStatusVariants>
