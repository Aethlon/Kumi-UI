import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type UiBlockButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "link"
  | "destructive"

type UiBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | {
      type: "button"
      label: string
      variant?: UiBlockButtonVariant
      onClick?: () => void
    }
  | { type: "stat"; label: string; value: string }
  | { type: "list"; items: string[] }

function renderBlock(block: UiBlock) {
  switch (block.type) {
    case "heading":
      return (
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {block.text}
        </h3>
      )
    case "paragraph":
      return (
        <p className="text-sm font-normal text-muted-foreground">
          {block.text}
        </p>
      )
    case "image":
      return (
        <figure className="flex flex-col gap-2">
          <img
            src={block.src}
            alt={block.alt}
            className="w-full rounded-xl object-cover"
          />
          {block.caption ? (
            <figcaption className="text-xs font-normal text-muted-foreground">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      )
    case "button":
      return (
        <div>
          <Button
            type="button"
            variant={block.variant ?? "default"}
            onClick={block.onClick}
            className="w-fit focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {block.label}
          </Button>
        </div>
      )
    case "stat":
      return (
        <div className="flex items-baseline justify-between gap-3 rounded-2xl bg-card px-4 py-3 shadow-[var(--shadow-card)]">
          <span className="text-micro">{block.label}</span>
          <span className="font-dotmatrix text-xl text-foreground">
            {block.value}
          </span>
        </div>
      )
    case "list":
      return (
        <ul className="flex flex-col gap-2">
          {block.items.map((item, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span
                aria-hidden
                className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
              />
              <span className="text-sm font-normal text-foreground">
                {item}
              </span>
            </li>
          ))}
        </ul>
      )
    default:
      return null
  }
}

function UiBlockRenderer({
  blocks,
  className,
}: {
  blocks: UiBlock[]
  className?: string
}) {
  return (
    <div
      data-slot="ui-block-renderer"
      className={cn("flex w-full max-w-md flex-col gap-3", className)}
    >
      {blocks.map((block, index) => (
        <div key={index}>{renderBlock(block)}</div>
      ))}
    </div>
  )
}

export { UiBlockRenderer }
export type { UiBlock, UiBlockButtonVariant }
