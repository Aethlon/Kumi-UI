import * as React from "react"

import { Input } from "../input/input"
import { cn } from "@kumi/utils"

import { terminalPaneVariants, type TerminalPaneVariantProps } from "./terminal-pane.variants"
import type { TerminalPaneProps } from "./terminal-pane.types"

/*
 * TerminalPane — the working body of a terminal: scrollable scrollback
 * (role="log", same line shape as the shipped Terminal) plus a live
 * prompt input line. Compose it inside TerminalHeader/TerminalTabs
 * chrome, or stand it alone as a boxed pane.
 */
function TerminalPane({
  lines = [],
  promptLabel = "$",
  promptContext,
  placeholder = "Type a command…",
  onSubmit,
  showInput = true,
  inputLabel = "Terminal input",
  emptyText = "No output yet.",
  variant,
  size,
  className,
  ...props
}: TerminalPaneProps & TerminalPaneVariantProps) {
  const bodyRef = React.useRef<HTMLDivElement>(null)
  const [value, setValue] = React.useState("")

  React.useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [lines])

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const command = value.trim()
    if (!command) return
    onSubmit?.(command)
    setValue("")
  }

  const prompt = (
    <span aria-hidden className="shrink-0 text-foreground">
      {promptContext ? <>{promptContext} </> : null}
      <span className="text-muted-foreground">{promptLabel}</span>
    </span>
  )

  return (
    <div data-slot="terminal-pane" className={cn(terminalPaneVariants({ variant, size }), className)} {...props}>
      <div
        ref={bodyRef}
        data-slot="terminal-pane-body"
        className="max-h-64 min-h-24 flex-1 overflow-y-auto overscroll-contain px-3.5 py-3 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin]"
      >
        <div role="log" aria-label="Terminal output" aria-live="polite" className="s02-list-in flex flex-col gap-1 font-dotmatrix text-xs leading-relaxed">
          {lines.map((line, index) => (
            <div key={index} className="flex min-w-0 gap-2.5">
              {line.type === "command" ? prompt : null}
              <code
                className={cn(
                  "min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]",
                  line.type === "command" && "font-medium text-foreground",
                  line.type === "output" && "text-muted-foreground",
                  line.type === "error" && "text-rx-rose",
                )}
              >
                {line.text}
              </code>
            </div>
          ))}
          {lines.length === 0 ? <p className="text-muted-foreground">{emptyText}</p> : null}
        </div>
      </div>
      {showInput ? (
        <form
          data-slot="terminal-pane-input-row"
          onSubmit={handleSubmit}
          className="flex items-center gap-2.5 border-t border-border/35 px-3.5 py-2"
        >
          <span className="font-dotmatrix text-xs">{prompt}</span>
          <Input
            aria-label={inputLabel}
            placeholder={placeholder}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="min-h-11 flex-1 bg-transparent font-dotmatrix text-xs shadow-none hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none"
          />
        </form>
      ) : null}
    </div>
  )
}

export { TerminalPane }
