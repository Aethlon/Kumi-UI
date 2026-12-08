import { useMemo } from "react"

import Prism from "prismjs"
// Registered grammars. Order matters inside Prism: prism-typescript extends
// prism-javascript, prism-jsx needs markup + javascript, prism-tsx needs
// typescript + jsx.
import "prismjs/components/prism-markup"
import "prismjs/components/prism-javascript"
import "prismjs/components/prism-typescript"
import "prismjs/components/prism-jsx"
import "prismjs/components/prism-tsx"
import "prismjs/components/prism-json"
import "prismjs/components/prism-bash"
import "prismjs/components/prism-css"

import { cn } from "@/lib/utils"

/** Alias/ext → Prism grammar id. Absent = plaintext (no highlighting). */
const GRAMMAR_IDS: Record<string, string> = {
  tsx: "tsx",
  ts: "typescript",
  typescript: "typescript",
  jsx: "jsx",
  js: "javascript",
  javascript: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  json: "json",
  jsonc: "json",
  bash: "bash",
  sh: "bash",
  shell: "bash",
  zsh: "bash",
  terminal: "bash",
  css: "css",
  html: "markup",
  htm: "markup",
  xml: "markup",
  svg: "markup",
  markup: "markup",
}

/** Resolve a user-facing language/label/filename token to a Prism grammar id. */
export function resolveGrammarId(language?: string | null): string | undefined {
  if (!language) return undefined
  let key = language.trim().toLowerCase()
  if (key.startsWith("language-")) key = key.slice("language-".length)
  // "example.tsx" → "tsx"; "tsx — provider props" → "tsx"
  const dot = key.lastIndexOf(".")
  if (dot >= 0) key = key.slice(dot + 1)
  key = key.split(/[^a-z0-9+#-]/)[0] ?? ""
  return GRAMMAR_IDS[key] ?? (key ? Prism.languages[key] ? key : undefined : undefined)
}

/** Grammar id from a filename's extension ("button.tsx" → "tsx"). */
export function languageFromFilename(
  filename?: string | null,
): string | undefined {
  if (!filename) return undefined
  const base = filename.split(/[\\/]/).pop() ?? filename
  const dot = base.lastIndexOf(".")
  if (dot <= 0) return undefined
  return base.slice(dot + 1).toLowerCase() || undefined
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

function SyntaxCode({
  code,
  language = "tsx",
  className,
  showLineNumbers = false,
}: {
  code: string
  language?: string
  className?: string
  showLineNumbers?: boolean
}) {
  const normalized = code.replace(/^\r?\n/, "").replace(/\s+$/, "")

  const { html, grammarId } = useMemo(() => {
    const id = resolveGrammarId(language)
    const grammar = id ? Prism.languages[id] : undefined
    if (!id || !grammar) return { html: escapeHtml(normalized), grammarId: id }
    // Prism.highlight escapes the source text before wrapping tokens, so
    // its output is safe to inject.
    return { html: Prism.highlight(normalized, grammar, id), grammarId: id }
  }, [normalized, language])

  const codeElement = (
    <code
      className={grammarId ? `language-${grammarId}` : undefined}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )

  if (!showLineNumbers) {
    return (
      <pre
        className={cn(
          "kumi-code overflow-x-auto font-dotmatrix text-xs leading-6 whitespace-pre",
          className,
        )}
      >
        {codeElement}
      </pre>
    )
  }

  const lineNumbers = normalized
    .split("\n")
    .map((_, index) => String(index + 1))
    .join("\n")

  return (
    <div
      className={cn(
        "kumi-code flex overflow-x-auto font-dotmatrix text-xs leading-6",
        className,
      )}
    >
      <pre
        aria-hidden
        className="select-none pr-4 text-right whitespace-pre text-muted-foreground/60"
      >
        <code>{lineNumbers}</code>
      </pre>
      <pre className="flex-1 whitespace-pre">{codeElement}</pre>
    </div>
  )
}

export { SyntaxCode }
