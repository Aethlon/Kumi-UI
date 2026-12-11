import * as React from "react"

import { Button } from "../button/button"
import { Field } from "../field/field"
import { Input } from "../input/input"
import { Textarea } from "../textarea/textarea"
import { cn } from "@kumi/utils"

const FLAG_OPTIONS = [
  { flag: "g", label: "Global" },
  { flag: "i", label: "Case insensitive" },
  { flag: "m", label: "Multiline" },
  { flag: "s", label: "DotAll" },
] as const

function RegexTester({
  defaultPattern = "\\b\\w+@\\w+\\.com\\b",
  defaultText = "Ping jane@example.com and ops@grid.io before 08:41.",
  defaultFlags = "g",
  className,
}: {
  defaultPattern?: string
  defaultText?: string
  defaultFlags?: string
  className?: string
}) {
  const [pattern, setPattern] = React.useState(defaultPattern)
  const [text, setText] = React.useState(defaultText)
  const [flags, setFlags] = React.useState(defaultFlags)

  function toggleFlag(flag: string) {
    setFlags((current) =>
      current.includes(flag) ? current.replace(flag, "") : `${current}${flag}`,
    )
  }

  const result = React.useMemo(() => {
    try {
      const normalizedFlags = Array.from(new Set(flags.split(""))).join("")
      const execFlags = normalizedFlags.includes("g")
        ? normalizedFlags
        : `${normalizedFlags}g`
      const regex = new RegExp(pattern, execFlags)
      const matches = pattern.length
        ? Array.from(text.matchAll(regex)).filter((m) => m[0].length > 0)
        : []
      const visible = normalizedFlags.includes("g") ? matches : matches.slice(0, 1)
      return { matches: visible, error: null as string | null }
    } catch (error) {
      return {
        matches: [],
        error: error instanceof Error ? error.message : "Invalid pattern",
      }
    }
  }, [pattern, text, flags])

  const parts: React.ReactNode[] = []
  let cursor = 0
  result.matches.forEach((match, index) => {
    const start = match.index ?? 0
    if (start > cursor) parts.push(text.slice(cursor, start))
    parts.push(
      <mark
        key={`${start}-${index}`}
        className="rounded-sm bg-foreground/12 px-1 py-0.5 text-foreground shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent)]"
      >
        {match[0]}
      </mark>,
    )
    cursor = start + match[0].length
  })
  if (cursor < text.length) parts.push(text.slice(cursor))

  return (
    <div
      data-slot="regex-tester"
      className={cn("grid w-full max-w-xl gap-3.5", className)}
    >
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <Field label="Pattern" error={result.error ?? undefined}>
          <Input
            value={pattern}
            onChange={(event) => setPattern(event.target.value)}
            className="min-h-11 font-dotmatrix text-xs"
            aria-invalid={result.error ? true : undefined}
            placeholder="Regular expression…"
          />
        </Field>
        <div
          role="group"
          aria-label="Regular expression flags"
          className="flex items-center gap-1 rounded-lg bg-muted/45 p-1"
        >
          {FLAG_OPTIONS.map((option) => {
            const active = flags.includes(option.flag)
            return (
              <Button
                key={option.flag}
                type="button"
                size="xs"
                variant={active ? "secondary" : "ghost"}
                aria-pressed={active}
                aria-label={`${option.label} (${option.flag})`}
                title={option.label}
                onClick={() => toggleFlag(option.flag)}
                className={cn(
                  "min-h-11 min-w-11 font-dotmatrix text-xs lowercase active:scale-[0.98] motion-reduce:active:scale-100",
                  active && "text-foreground",
                )}
              >
                {option.flag}
              </Button>
            )
          })}
        </div>
      </div>

      <Field label="Test text">
        <Textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={3}
        />
      </Field>

      <div className="rounded-xl bg-card p-4 shadow-[var(--shadow-card)]">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5">
          <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {result.matches.length}{" "}
            {result.matches.length === 1 ? "MATCH" : "MATCHES"}
            {result.matches.length > 0
              ? ` · ${Array.from(new Set(result.matches.map((m) => m[0]))).length} UNIQUE`
              : ""}
          </p>
          <span className="font-dotmatrix text-xs text-muted-foreground">
            /{pattern || "empty"}/{flags || "—"}
          </span>
        </div>
        <p className="text-sm leading-relaxed font-normal break-words text-muted-foreground">
          {parts}
        </p>

        {result.matches.length > 0 ? (
          <ul className="s02-list-in mt-3 flex flex-wrap gap-1.5 border-t border-border/30 pt-3">
            {result.matches.slice(0, 8).map((match, index) => {
              const start = match.index ?? 0
              return (
                <li
                  key={`${start}-${index}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-muted/60 px-2 py-1 font-dotmatrix text-[0.7rem] text-foreground"
                >
                  <span className="text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="max-w-[14ch] truncate">{match[0]}</span>
                  <span className="text-muted-foreground/80">
                    {start}..{start + match[0].length}
                  </span>
                </li>
              )
            })}
          </ul>
        ) : null}
      </div>
    </div>
  )
}

export { RegexTester }
