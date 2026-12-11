import * as React from "react"
import {
  CheckIcon as Check,
  CodeIcon as Code,
  EnvelopeSimpleIcon as EnvelopeSimple,
  LinkSimpleIcon as LinkSimple,
  ShareNetworkIcon as ShareNetwork,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { shareMenuVariants, type ShareMenuVariantProps } from "./share-menu.variants"
import type { ShareMenuItem, ShareMenuProps } from "./share-menu.types"

const DEFAULT_ITEMS: ShareMenuItem[] = [
  { id: "copy-link", label: "Copy link", icon: <LinkSimple size={16} weight="light" aria-hidden /> },
  { id: "email", label: "Share via email", icon: <EnvelopeSimple size={16} weight="light" aria-hidden /> },
  { id: "embed", label: "Copy embed code", icon: <Code size={16} weight="light" aria-hidden /> },
]

function ShareMenu({
  items,
  shareUrl,
  triggerLabel = "Share",
  ariaLabel = "Open share menu",
  align = "end",
  onSelect,
  className,
  variant,
  size,
  ...props
}: ShareMenuProps & ShareMenuVariantProps) {
  const all = items ?? DEFAULT_ITEMS
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const buttonSize = size === "sm" ? "sm" : size === "lg" ? "lg" : "default"
  const buttonVariant = variant === "quiet" ? "ghost" : variant === "panel" ? "secondary" : "outline"

  React.useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  function handleSelect(item: ShareMenuItem) {
    onSelect?.(item.id, item)
    if (item.id !== "copy-link" && item.id !== "embed") return
    const text = item.id === "embed" ? `<iframe src="${shareUrl ?? ""}" />` : (shareUrl ?? "")
    try {
      const pending = typeof navigator !== "undefined" ? navigator.clipboard?.writeText(text) : undefined
      pending?.catch(() => undefined)
    } catch {
      // Clipboard unavailable (permissions/insecure context): feedback still shows.
    }
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div data-slot="share-menu" className={cn(shareMenuVariants({ variant, size }), className)} {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant={buttonVariant} size={buttonSize} />} aria-label={ariaLabel}>
          {copied ? (
            <Check size={16} weight="light" aria-hidden className="text-rx-emerald" />
          ) : (
            <ShareNetwork size={16} weight="light" aria-hidden />
          )}
          <span className="max-w-32 truncate">{copied ? "Copied" : triggerLabel}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="min-w-52 max-w-[calc(100vw-1.5rem)] overscroll-contain [&_[data-slot=dropdown-menu-item]]:active:bg-accent [&_[data-slot=dropdown-menu-item]]:active:text-foreground max-sm:[&_[data-slot=dropdown-menu-item]]:min-h-11">
          <DropdownMenuLabel className="font-dotmatrix text-xs text-muted-foreground">SHARE</DropdownMenuLabel>
          {all.map((item) => (
            <DropdownMenuItem key={item.id} disabled={item.disabled} onClick={() => handleSelect(item)}>
              {item.icon}
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { ShareMenu }
