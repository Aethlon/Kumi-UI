import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { replyChainVariants, type ReplyChainVariantProps } from "./reply-chain.variants"
import type { ReplyChainProps } from "./reply-chain.types"

function initials(name: string, label?: string) {
  if (label) return label
  return name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("") || "?"
}

function ReplyChain({
  className, variant, size, items = [], currentId, onSelect, children, ...props
}: ReplyChainProps & ReplyChainVariantProps) {
  const current = currentId ?? items[items.length - 1]?.id
  return (
    <div data-slot="reply-chain" className={cn(replyChainVariants({ variant, size }), className)} {...props}>
      {items.length > 0 ? (
        <ol className="relative flex min-w-0 flex-col">
          {items.map((item, index) => {
            const isCurrent = item.id === current
            const isLast = index === items.length - 1
            const inner = (
              <>
                <span aria-hidden className={cn("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ring-1 ring-border/35", isCurrent ? "bg-brand text-brand-foreground" : "bg-muted text-muted-foreground")}>
                  <Avatar size="sm" className="size-6 rounded-full">
                    <AvatarFallback className={cn("rounded-full font-dotmatrix text-[0.6rem]", isCurrent && "bg-brand text-brand-foreground")}>{initials(item.author, item.avatarLabel)}</AvatarFallback>
                  </Avatar>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span data-slot="reply-chain-author" className="truncate text-foreground/85">{item.author}</span>
                    {item.time ? <span className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground">{item.time}</span> : null}
                    <span className="ml-auto shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">depth {String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <span className={cn("mt-0.5 block min-w-0 rounded-lg border px-2.5 py-1.5 wrap-break-word transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", isCurrent ? "border-brand/60 bg-brand/10 text-foreground" : "border-border/35 bg-muted/50 text-muted-foreground")}>{item.text}</span>
                </span>
              </>
            )
            return (
              <li key={item.id} data-slot="reply-chain-item" data-current={isCurrent || undefined} className="relative flex min-w-0 gap-2.5 pb-3 last:pb-0">
                {!isLast ? <span aria-hidden className="absolute top-7 bottom-0 left-3 w-px bg-border/35" /> : null}
                {onSelect ? (
                  <button type="button" aria-current={isCurrent ? "true" : undefined} onClick={() => onSelect(item.id)}
                    className="flex w-full min-w-0 gap-2.5 rounded-lg text-left outline-none hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50">{inner}</button>
                ) : (
                  <div className="flex w-full min-w-0 gap-2.5">{inner}</div>
                )}
              </li>
            )
          })}
        </ol>
      ) : (
        <div className="flex min-w-0 flex-col gap-2.5 border-l border-border/35 pl-4">{children}</div>
      )}
    </div>
  )
}

export { ReplyChain }
