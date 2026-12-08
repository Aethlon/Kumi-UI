import { useEffect, useState } from "react"
import { Copy } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { CheckIcon } from "@/lib/icons"

import { SyntaxCode, languageFromFilename } from "./SyntaxCode"

function CodeBlock({
  code,
  label = "tsx",
  language,
  filename,
  showLineNumbers = false,
}: {
  code: string
  label?: string
  language?: string
  filename?: string
  showLineNumbers?: boolean
}) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
    } catch {
      /* clipboard unavailable */
    }
  }

  const resolvedLanguage =
    language ?? languageFromFilename(filename) ?? label

  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between px-5 pt-3 pb-2">
        <span className={filename ? "truncate text-sm font-normal text-foreground" : "text-micro"}>
          {filename ?? label}
        </span>
        <Button
          variant="ghost"
          size="icon-xs"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy code"}
        >
          {copied ? (
            <CheckIcon />
          ) : (
            <Copy weight="light" />
          )}
        </Button>
      </div>
      <SyntaxCode
        code={code}
        language={resolvedLanguage}
        showLineNumbers={showLineNumbers}
        className="max-h-96 overflow-auto px-5 pt-2 pb-5"
      />
    </div>
  )
}

export { CodeBlock }
