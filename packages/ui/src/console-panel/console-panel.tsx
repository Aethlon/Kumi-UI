import * as React from "react"
import { TerminalIcon as Terminal, TrashIcon as Trash } from "@kumi/icons"

import { Input } from "../input/input"
import { cn } from "@kumi/utils"

import { consolePanelVariants, type ConsolePanelVariantProps } from "./console-panel.variants"
import type { ConsolePanelProps } from "./console-panel.types"

/*
 * ConsolePanel — a complete REPL-ish console in one frame: header with
 * title and clear, scrollable command/output/error body (same line
 * shape as the shipped Terminal), a prompt input line, and a dotmatrix
 * footer. TerminalPane is the borderless body+input building block;
 * this panel is the finished framed surface.
 */
function ConsolePanel({
  lines = [],
  title = "Console",
  promptLabel = ">",
  promptContext,
  placeholder = "Type a command, Enter to run…",
  onSubmit,
  onClear,
  showInput = true,
  showFooter = true,
  inputLabel = "Console input",
  emptyText = "Console is empty. Type a command below.",
  variant,
  size,
  className,
  ...props
}: ConsolePanelProps & ConsolePanelVariantProps) {
  const bodyRef = React.useRef<HTMLDivElement>(null)
  const [value, setValue] = React.useState("")

  React.useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [lines])

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = value.trim()
    if (!input) return
    onSubmit?.(input)
    setValue("")
  }

  const prompt = (
    <span aria-hidden className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
      {promptContext ? <>{promptContext} </> : null}
      <span className="text-brand">{promptLabel}</span>
    </span>
  )

  return (
    <div data-slot="console-panel" className={cn(consolePanelVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center gap-2.5 border-b border-border/35 px-3.5 py-2.5">
        <Terminal aria-hidden size={16} weight="light" className="shrink-0 text-muted-foreground" />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</p>
        <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{lines.length} LINES</span>
        {onClear ? (
          <button
            type="button"
            aria-label="Clear console"
            onClick={onClear}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.95] motion-reduce:transition-none"
          >
            <Trash aria-hidden size={14} weight="light" />
          </button>
        ) : null}
      </div>
      <div
        ref={bodyRef}
        data-slot="console-panel-body"
        className="max-h-56 overflow-y-auto overscroll-contain px-3.5 py-3 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin]"
      >
        <div role="log" aria-label={title} aria-live="polite" className="flex flex-col gap-1 font-dotmatrix text-xs leading-relaxed">
          {lines.map((line, index) => (
            <div key={index} className="s02-overlay-in flex min-w-0 gap-2.5">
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
        <form data-slot="console-panel-input-row" onSubmit={handleSubmit} className="flex items-center gap-2.5 border-t border-border/35 px-3.5 py-2">
          {prompt}
          <Input
            aria-label={inputLabel}
            placeholder={placeholder}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="min-h-11 flex-1 bg-transparent font-dotmatrix text-xs shadow-none hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none sm:min-h-11"
          />
        </form>
      ) : null}
      {showFooter ? (
        <div className="flex items-center gap-3 border-t border-border/25 px-3.5 py-1.5">
          <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{lines.length} LINES</span>
          <span aria-hidden className="h-3 w-px bg-border" />
          <span className="hidden font-dotmatrix text-[0.65rem] text-muted-foreground sm:inline">ENTER TO RUN</span>
          <span className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground">REPL</span>
        </div>
      ) : null}
    </div>
  )
}

export { ConsolePanel }
