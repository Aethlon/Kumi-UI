import * as React from "react"

import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

function RegexTester({
  defaultPattern = "\\b\\w+@\\w+\\.com\\b",
  defaultText = "Ping jane@example.com and ops@grid.io before 08:41.",
  className,
}: {
  defaultPattern?: string
  defaultText?: string
  className?: string
}) {
  const [pattern, setPattern] = React.useState(defaultPattern)
  const [text, setText] = React.useState(defaultText)

  const result = React.useMemo(() => {
    try {
      const regex = new RegExp(pattern, "g")
      const matches = Array.from(text.matchAll(regex))
      return { matches, error: null as string | null }
    } catch (error) {
      return { matches: [], error: error instanceof Error ? error.message : "Invalid pattern" }
    }
  }, [pattern, text])

  const parts: React.ReactNode[] = []
  let cursor = 0
  result.matches.forEach((match, index) => {
    if (match.index > cursor) parts.push(text.slice(cursor, match.index))
    parts.push(
      <mark key={index} className="rounded bg-brand/20 px-0.5 text-foreground">
        {match[0]}
      </mark>,
    )
    cursor = match.index + match[0].length
  })
  if (cursor < text.length) parts.push(text.slice(cursor))

  return (
    <div data-slot="regex-tester" className={cn("grid w-full max-w-xl gap-3", className)}>
      <Field label="Pattern" error={result.error ?? undefined}>
        <Input
          value={pattern}
          onChange={(event) => setPattern(event.target.value)}
          className="font-dotmatrix text-xs"
          aria-invalid={result.error ? true : undefined}
          placeholder="Regular expression…"
        />
      </Field>
      <Field label="Test text">
        <Textarea value={text} onChange={(event) => setText(event.target.value)} rows={3} />
      </Field>
      <div className="rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]">
        <p className="pb-2 font-dotmatrix text-xs text-muted-foreground">
          {result.matches.length} {result.matches.length === 1 ? "MATCH" : "MATCHES"}
          {result.matches.length > 0
            ? ` · ${Array.from(new Set(result.matches.map((m) => m[0]))).length} UNIQUE`
            : ""}
        </p>
        <p className="text-sm leading-relaxed font-normal break-words text-muted-foreground">{parts}</p>
      </div>
    </div>
  )
}

export { RegexTester }
