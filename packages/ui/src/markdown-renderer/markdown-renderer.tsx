import * as React from "react"

import { CodeBlock } from "../code-block/code-block"
import { cn } from "@kumi/utils"

/* MarkdownRenderer — safe subset parser (no dangerouslySetInnerHTML);
   full CommonMark needs an external parser. */

const INLINE_PATTERN = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(INLINE_PATTERN)
  return parts.filter(Boolean).map((part, index) => {
    const key = `${keyPrefix}-${index}`
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={key} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={key}>{part.slice(1, -1)}</em>
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={key} className="rounded-md bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.85em] text-foreground">
          {part.slice(1, -1)}
        </code>
      )
    }
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+|#[^)\s]*)\)$/)
    if (link) {
      return (
        <a
          key={key}
          href={link[2]}
          target={link[2].startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          className="rounded-sm text-brand underline-offset-4 transition-[color,text-decoration-color] duration-150 ease-[var(--ease-snappy)] outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 active:text-foreground motion-reduce:transition-none"
        >
          {link[1]}
        </a>
      )
    }
    return <React.Fragment key={key}>{part}</React.Fragment>
  })
}

function MarkdownRenderer({
  content,
  className,
}: {
  content: string
  className?: string
}) {
  const blocks: React.ReactNode[] = []
  const lines = content.split("\n")
  let i = 0
  let key = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.trim() === "") {
      i += 1
      continue
    }

    if (line.trim().startsWith("```")) {
      const language = line.trim().slice(3).trim() || undefined
      const codeLines: string[] = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i])
        i += 1
      }
      i += 1
      blocks.push(
        <CodeBlock key={key++} code={codeLines.join("\n")} language={language} showLineNumbers={false} />,
      )
      continue
    }

    const heading = line.match(/^(#{1,3})\s+(.*)$/)
    if (heading) {
      const level = heading[1].length
      const text = renderInline(heading[2], `h${key}`)
      blocks.push(
        level === 1 ? (
          <h1 key={key++} className="text-xl font-semibold tracking-tight text-foreground">{text}</h1>
        ) : level === 2 ? (
          <h2 key={key++} className="text-base font-semibold text-foreground">{text}</h2>
        ) : (
          <h3 key={key++} className="text-sm font-semibold text-foreground">{text}</h3>
        ),
      )
      i += 1
      continue
    }

    if (/^\s*[-*•]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && (/^\s*[-*•]\s+/.test(lines[i]) || /^\s*\d+\.\s+/.test(lines[i]))) {
        items.push(lines[i].replace(/^\s*(?:[-*•]|\d+\.)\s+/, ""))
        i += 1
      }
      blocks.push(
        <ul key={key++} className="grid list-none gap-1.5 pl-1">
          {items.map((item, index) => (
            <li key={index} className="flex gap-2 text-sm font-normal text-muted-foreground">
              <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand/70" />
              <span>{renderInline(item, `li${key}-${index}`)}</span>
            </li>
          ))}
        </ul>,
      )
      continue
    }

    const paragraph: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("```") &&
      !/^#{1,3}\s+/.test(lines[i]) &&
      !/^\s*[-*•]\s+/.test(lines[i])
    ) {
      paragraph.push(lines[i])
      i += 1
    }
    blocks.push(
      <p key={key++} className="text-sm leading-relaxed font-normal break-words text-muted-foreground">
        {renderInline(paragraph.join(" "), `p${key}`)}
      </p>,
    )
  }

  return (
    <div data-slot="markdown-renderer" className={cn("s02-list-in grid w-full max-w-2xl min-w-0 gap-3", className)}>
      {blocks}
    </div>
  )
}

export { MarkdownRenderer }
