import * as React from "react"
import { Check, Copy } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { patchViewVariants, type PatchViewVariantProps } from "./patch-view.variants"
import type { PatchViewProps } from "./patch-view.types"

function PatchView({
  patch,
  filename,
  title,
  onCopy,
  variant,
  density,
  className,
  ...props
}: PatchViewProps & PatchViewVariantProps) {
  const [copied, setCopied] = React.useState(false)
  const lines = patch.replace(/\n$/, "").split("\n")

  async function copyPatch() {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(patch)
      }
    } catch {
      // Clipboard can be unavailable (permissions, non-secure context); the
      // patch text stays selectable and onCopy still notifies the parent.
    }
    setCopied(true)
    onCopy?.(patch)
  }

  return (
    <div data-slot="patch-view" className={cn(patchViewVariants({ variant, density }), className)} {...props}>
      <div className="flex min-w-0 items-center gap-3 border-b border-border/35 px-4 py-2.5">
        <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">
          {filename ?? title ?? "patch.diff"}
        </span>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">
          {copied ? "copied" : `${lines.length} lines`}
        </span>
        <Button type="button" size="sm" variant="ghost" onClick={copyPatch} className="shrink-0 gap-1.5">
          {copied ? (
            <Check size={14} weight="light" aria-hidden />
          ) : (
            <Copy size={14} weight="light" aria-hidden />
          )}
          {copied ? "Copied" : "Copy patch"}
        </Button>
      </div>

      {/* Patch scrolls internally; the surrounding stage never widens. */}
      <div className="max-h-80 overflow-auto">
        <pre aria-label={filename ? `Patch for ${filename}` : "Patch"} className="py-2 font-dotmatrix text-xs leading-relaxed whitespace-pre">
          {lines.map((line, index) => (
            <div
              key={index}
              className={cn(
                "px-4",
                line.startsWith("+") && !line.startsWith("+++") && "bg-rx-emerald/10 text-foreground",
                line.startsWith("-") && !line.startsWith("---") && "bg-rx-rose/10 text-foreground",
                (!line.startsWith("+") && !line.startsWith("-")) && "text-muted-foreground",
                line.startsWith("@@") && "text-muted-foreground",
              )}
            >
              {line || " "}
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}

export { PatchView }
