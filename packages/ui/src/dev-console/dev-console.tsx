import * as React from "react"
import {
  CheckIcon as Check,
  CopyIcon as Copy,
  TerminalIcon as Terminal,
  TrashIcon as Trash,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { devConsoleVariants, type DevConsoleVariantProps } from "./dev-console.variants"
import type { DevConsoleLine, DevConsoleProps } from "./dev-console.types"

const TONE_DOT: Record<string, string> = {
  info: "bg-rx-sky",
  success: "bg-rx-emerald",
  warn: "bg-rx-amber",
  error: "bg-rx-rose",
  system: "bg-muted-foreground",
}
const TONE_TEXT: Record<string, string> = {
  info: "text-foreground/90",
  success: "text-foreground",
  warn: "text-foreground",
  error: "text-foreground",
  system: "text-muted-foreground",
}
const SEED: DevConsoleLine[] = [
  { id: "seed-1", text: "dev console ready — type a command and press Enter", tone: "system", time: "08:42:01" },
  { id: "seed-2", text: "$ npm run dev", tone: "info", time: "08:42:03" },
  { id: "seed-3", text: "vite connected. client ready.", tone: "success", time: "08:42:04" },
]

function DevConsole({
  title = "Console",
  lines,
  initialLines,
  placeholder = "Type a command…  (try: help, clear, status)",
  emptyLabel = "No output yet.",
  showInput = true,
  onCommand,
  onClear,
  className,
  variant,
  size = "md",
  ...props
}: DevConsoleProps & DevConsoleVariantProps) {
  const [session, setSession] = React.useState<DevConsoleLine[]>([])
  const [baseHidden, setBaseHidden] = React.useState(false)
  const [value, setValue] = React.useState("")
  const [copied, setCopied] = React.useState(false)
  const counter = React.useRef(0)
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const copyTimer = React.useRef<number | undefined>(undefined)

  const base = lines ?? initialLines ?? SEED
  const display: DevConsoleLine[] = [...(baseHidden ? [] : base), ...session]

  React.useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [display.length])

  React.useEffect(() => () => {
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
  }, [])

  function nextId(prefix: string) {
    counter.current += 1
    return `${prefix}-${counter.current}`
  }

  function handleClear() {
    setSession([])
    setBaseHidden(true)
    onClear?.()
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const command = value.trim()
    if (!command) return
    setValue("")
    setBaseHidden(false)
    if (command.toLowerCase() === "clear") {
      handleClear()
      return
    }
    const echo: DevConsoleLine = { id: nextId("cmd"), text: `> ${command}`, tone: "system" }
    let extra: DevConsoleLine[] = []
    const result = onCommand?.(command)
    if (typeof result === "string" && result) {
      extra = [{ id: nextId("out"), text: result, tone: "info" }]
    } else if (Array.isArray(result)) {
      extra = result.map((l, i) => ({ ...l, id: l.id || nextId(`out-${i}`) }))
    } else if (result === undefined && command.toLowerCase() === "help") {
      extra = [
        { id: nextId("out"), text: "commands: help · clear · status — wire onCommand for custom output", tone: "info" },
      ]
    } else if (result === undefined) {
      extra = [{ id: nextId("out"), text: `ran "${command}"`, tone: "info" }]
    }
    setSession((prev) => [...prev, echo, ...extra])
  }

  async function handleCopy() {
    try {
      await navigator.clipboard?.writeText(display.map((l) => l.text).join("\n"))
    } catch {
      /* clipboard unavailable — feedback still shows */
    }
    setCopied(true)
    if (copyTimer.current !== undefined) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div data-slot="dev-console" className={cn(devConsoleVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center gap-2 px-4 pt-3.5">
        <Terminal size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground">{display.length} LINES</span>
        <Button type="button" variant="ghost" size="sm" className="min-h-11 sm:min-h-9" onClick={handleCopy} aria-label="Copy console output">
          {copied ? <Check size={14} weight="light" aria-hidden="true" /> : <Copy size={14} weight="light" aria-hidden="true" />}
          <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        </Button>
        <Button type="button" variant="ghost" size="sm" className="min-h-11 sm:min-h-9" onClick={handleClear} aria-label="Clear console">
          <Trash size={14} weight="light" aria-hidden="true" />
          <span className="hidden sm:inline">Clear</span>
        </Button>
      </div>

      <div className="px-4">
        <div
          ref={scrollRef}
          role="log"
          aria-label="Console output"
          aria-live="polite"
          className="s02-list-in flex max-h-64 flex-col gap-1 overflow-x-auto overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-background/60 p-3"
        >
          {display.length === 0 ? (
            <p className="font-dotmatrix text-xs text-muted-foreground">{emptyLabel}</p>
          ) : (
            display.map((line) => (
              <div key={line.id} className="flex items-baseline gap-2 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none">
                <span aria-hidden="true" className={cn("mt-0.5 size-1.5 shrink-0 translate-y-[-1px] rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none", TONE_DOT[line.tone ?? "info"])} />
                <span className={cn("min-w-0 flex-1 font-dotmatrix text-xs break-words whitespace-pre-wrap", TONE_TEXT[line.tone ?? "info"])}><span className="sr-only">{line.tone ?? "info"}: </span>{line.text}</span>
                {line.time ? <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground/70">{line.time}</span> : null}
              </div>
            ))
          )}
        </div>
      </div>

      {showInput ? (
        <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 pb-4">
          <span aria-hidden="true" className="font-dotmatrix text-sm text-brand">›</span>
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            aria-label="Console command"
            className="font-dotmatrix text-xs"
          />
          <Button type="submit" size="sm" className="min-h-11 sm:min-h-9" disabled={!value.trim()}>Run</Button>
        </form>
      ) : (
        <div className="pb-4" />
      )}
    </div>
  )
}

export { DevConsole }
