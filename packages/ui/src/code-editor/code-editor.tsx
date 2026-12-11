import * as React from "react"

import { cn } from "@kumi/utils"

function CodeEditor({
  value,
  defaultValue = "",
  onValueChange,
  filename,
  placeholder = "// Write code…",
  className,
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  filename?: string
  placeholder?: string
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const gutterRef = React.useRef<HTMLPreElement>(null)
  const current = value ?? internal
  const lines = current.split("\n").length

  function syncScroll(event: React.UIEvent<HTMLTextAreaElement>) {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = event.currentTarget.scrollTop
    }
  }

  return (
    <div
      data-slot="code-editor"
      data-lines={lines}
      className={cn(
        "flex w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)] transition-[box-shadow] duration-150 ease-[var(--ease-snappy)] outline-none focus-within:ring-3 focus-within:ring-ring/50 motion-reduce:transition-none",
        className,
      )}
    >
      {filename ? (
        <p className="px-4 pt-3 font-dotmatrix text-xs text-muted-foreground">{filename}</p>
      ) : null}
      <div className="flex min-h-40">
        <pre
          ref={gutterRef}
          aria-hidden
          className="w-11 shrink-0 overflow-hidden px-3 py-3 text-right font-dotmatrix text-xs leading-5 text-muted-foreground/60 select-none"
        >
          {Array.from({ length: lines }, (_, index) => (
            <div key={index}>{index + 1}</div>
          ))}
        </pre>
        <textarea
          value={current}
          onChange={(event) => {
            if (value === undefined) setInternal(event.target.value)
            onValueChange?.(event.target.value)
          }}
          onScroll={syncScroll}
          onKeyDown={(event) => {
            if (event.key === "Tab") {
              event.preventDefault()
              const target = event.currentTarget
              const start = target.selectionStart
              const next = `${current.slice(0, start)}  ${current.slice(target.selectionEnd)}`
              if (value === undefined) setInternal(next)
              onValueChange?.(next)
              requestAnimationFrame(() => {
                target.selectionStart = target.selectionEnd = start + 2
              })
            }
          }}
          placeholder={placeholder}
          aria-label={filename ? `Editor for ${filename}` : "Code editor"}
          spellCheck={false}
          className="min-w-0 flex-1 resize-y bg-transparent px-2 py-3 font-dotmatrix text-xs leading-5 text-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] placeholder:text-muted-foreground/50 selection:bg-brand/25 selection:text-foreground focus-visible:outline-none motion-reduce:transition-none"
        />
      </div>
      <p className="px-4 pb-2.5 font-dotmatrix text-[0.6rem] text-muted-foreground">
        {lines} LINES · {current.length} CHARS
      </p>
    </div>
  )
}

export { CodeEditor }
