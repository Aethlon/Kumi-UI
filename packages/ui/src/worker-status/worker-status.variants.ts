import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: one status vocabulary (dot + label) shared by the worker and
   run surfaces. Colour is always paired with written text, never colour alone.
   State changes tween colour and the indicator (200-240ms, --ease-snappy);
   every transition collapses under prefers-reduced-motion. */
export const workerStatusVariants = cva(
  "inline-flex max-w-full min-w-0 shrink-0 items-center gap-1.5 font-dotmatrix whitespace-nowrap transition-[color,background-color,box-shadow,opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      status: {
        running: "text-rx-sky",
        waiting: "text-rx-amber",
        queued: "text-muted-foreground",
        done: "text-rx-emerald",
        failed: "text-rx-rose",
        paused: "text-muted-foreground",
        idle: "text-muted-foreground",
        offline: "text-muted-foreground/70",
      },
      appearance: {
        pill: "rounded-full px-2.5 py-0.5 ring-1",
        plain: "px-0 py-0",
      },
      size: {
        sm: "text-[0.65rem] tracking-wide",
        md: "text-xs tracking-wide",
      },
    },
    compoundVariants: [
      { status: "running", appearance: "pill", class: "bg-rx-sky/12 ring-rx-sky/30" },
      { status: "waiting", appearance: "pill", class: "bg-rx-amber/12 ring-rx-amber/30" },
      { status: "done", appearance: "pill", class: "bg-rx-emerald/12 ring-rx-emerald/25" },
      { status: "failed", appearance: "pill", class: "bg-rx-rose/12 ring-rx-rose/30" },
      {
        status: "queued",
        appearance: "pill",
        class: "bg-muted/60 ring-border/35",
      },
      {
        status: "paused",
        appearance: "pill",
        class: "bg-muted/60 ring-border/35",
      },
      { status: "idle", appearance: "pill", class: "bg-muted/60 ring-border/35" },
      {
        status: "offline",
        appearance: "pill",
        class: "bg-muted/40 ring-border/25",
      },
    ],
    defaultVariants: { status: "idle", appearance: "pill", size: "sm" },
  },
)

export const workerStatusDotVariants = cva(
  "size-1.5 shrink-0 rounded-full transition-[background-color,opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      status: {
        running: "bg-rx-sky s02-breathe",
        waiting: "bg-rx-amber s02-breathe",
        queued: "bg-muted-foreground/70",
        done: "bg-rx-emerald",
        failed: "bg-rx-rose",
        paused: "bg-muted-foreground/70",
        idle: "bg-muted-foreground/60",
        offline: "bg-muted-foreground/40",
      },
    },
    defaultVariants: { status: "idle" },
  },
)

export type WorkerStatusVariantProps = VariantProps<typeof workerStatusVariants>
export type WorkerStatusValue = NonNullable<WorkerStatusVariantProps["status"]>
