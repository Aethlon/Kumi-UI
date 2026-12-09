import { useRef } from "react"
import { Copy } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { SyntaxCode, languageFromFilename } from "./SyntaxCode"
import { copyShortcut, useCopyFeedback } from "./components/useCopy"

function selectCode(node: HTMLElement | null) {
  if (!node) return
  const pre = node.querySelector("pre")
  const selection = window.getSelection()
  if (!pre || !selection) return
  const range = document.createRange()
  range.selectNodeContents(pre)
  selection.removeAllRanges()
  selection.addRange(range)
}

function CodeBlock({
  code,
  label = "tsx",
  language,
  filename,
  showLineNumbers = false,
  className,
}: {
  code: string
  label?: string
  language?: string
  filename?: string
  showLineNumbers?: boolean
  className?: string
}) {
  const surfaceRef = useRef<HTMLDivElement | null>(null)
  const { state, copy } = useCopyFeedback()

  async function handleCopy() {
    const ok = await copy(code)
    // Clipboard API blocked and execCommand refused: select the source so
    // the keyboard shortcut still works, and say so next to the button.
    if (!ok) selectCode(surfaceRef.current)
  }

  const resolvedLanguage = language ?? languageFromFilename(filename) ?? label
  const actionLabel =
    state === "copied"
      ? "Copied"
      : state === "failed"
        ? `Press ${copyShortcut()}`
        : "Copy"

  return (
    <div
      ref={surfaceRef}
      className={cn(
        "group/code relative min-w-0 max-w-full overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex min-w-0 items-center justify-between gap-3 px-5 pt-3 pb-2">
        <span
          className={cn(
            "min-w-0 flex-1 truncate",
            filename
              ? "text-sm font-normal text-foreground"
              : "text-micro",
          )}
        >
          {filename ?? label}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          aria-label={
            state === "copied" ? "Copied to clipboard" : "Copy code"
          }
          className={cn(
            "h-11 shrink-0 gap-1.5 px-2 text-xs text-muted-foreground sm:h-8",
            state === "copied" && "text-foreground",
          )}
        >
          {state === "copied" ? (
            <CheckIcon aria-hidden className="size-3.5" />
          ) : (
            <Copy aria-hidden size={14} weight="light" />
          )}
          <span
            aria-live="polite"
            className={cn(
              "min-w-11 text-right tabular-nums",
              state === "failed" && "text-foreground",
            )}
          >
            {actionLabel}
          </span>
        </Button>
      </div>
      <SyntaxCode
        code={code}
        language={resolvedLanguage}
        showLineNumbers={showLineNumbers}
        className="max-h-96 min-w-0 max-w-full overflow-auto px-5 pt-2 pb-5"
      />
    </div>
  )
}

export { CodeBlock }
