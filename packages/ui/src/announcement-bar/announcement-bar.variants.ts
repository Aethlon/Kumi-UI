import { cva, type VariantProps } from "class-variance-authority"

/* Slim centred strip: flat tonal surface, hairline bottom rule, small
   text. Tone lives on the glyph and link only — flat fills only. */
export const announcementBarVariants = cva(
  "relative flex w-full min-w-0 flex-wrap items-center justify-center gap-x-2.5 gap-y-1 border-b border-border/35 px-3 py-2 font-normal text-foreground transition-[background-color,border-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none sm:px-4",
  {
    variants: {
      variant: {
        default: "bg-muted/70",
        brand: "bg-brand/10",
        success: "bg-muted/70",
        warning: "bg-muted/70",
        error: "bg-muted/70",
      },
      size: {
        sm: "py-1.5 text-xs",
        default: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type AnnouncementBarVariantProps = VariantProps<typeof announcementBarVariants>
