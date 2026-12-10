import { cva, type VariantProps } from "class-variance-authority"

export const proseVariants = cva(
  [
    "min-w-0 text-foreground",
    "[&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
    "[&_p]:my-4 [&_p]:leading-7 [&_p]:text-muted-foreground",
    "[&_h1]:mt-8 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-semibold [&_h1]:tracking-tight [&_h1]:text-balance [&_h1]:text-foreground",
    "[&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-balance [&_h2]:text-foreground",
    "[&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-foreground",
    "[&_a]:rounded-sm [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-[color,opacity] [&_a]:duration-[var(--duration-micro)] [&_a]:ease-[var(--ease-snappy)] [&_a]:focus-visible:ring-3 [&_a]:focus-visible:ring-ring/50 [&_a]:focus-visible:outline-none [&_a]:active:opacity-70 hover:[&_a]:text-foreground motion-reduce:[&_a]:transition-none",
    "[&_strong]:font-normal [&_strong]:text-foreground",
    "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6 [&_ul]:text-muted-foreground",
    "[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-6 [&_ol]:text-muted-foreground",
    "[&_li]:leading-7 [&_li]:marker:text-muted-foreground",
    "[&_code]:rounded-md [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-dotmatrix [&_code]:text-[0.8125rem] [&_code]:text-foreground",
    "[&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-border/35 [&_pre]:bg-muted/50 [&_pre]:p-3 [&_pre]:font-dotmatrix [&_pre]:text-xs [&_pre]:leading-6",
    "[&_pre_code]:bg-transparent [&_pre_code]:p-0",
    "[&_blockquote]:my-4 [&_blockquote]:border-l-2 [&_blockquote]:border-border [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground",
    "[&_hr]:my-6 [&_hr]:border-border/35",
    "[&_img]:rounded-lg",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "text-sm [&_p]:leading-6 [&_li]:leading-6",
        default: "text-[0.9375rem]",
        lg: "text-lg [&_p]:leading-8 [&_li]:leading-8",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export type ProseVariantProps = VariantProps<typeof proseVariants>
