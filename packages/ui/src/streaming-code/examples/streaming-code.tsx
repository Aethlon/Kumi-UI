import * as React from "react"

import { Button } from "@kumi/ui/button"
import { StreamingCode } from "@kumi/ui/streaming-code"

const SNIPPETS = {
  typescript: {
    language: "typescript",
    code: "function greet(name: string) {\n  return `Hello, ${name}`\n}\n\ngreet(\"Kumi\")",
  },
  python: {
    language: "python",
    code: "def greet(name):\n    return f\"Hello, {name}\"\n\nprint(greet(\"Kumi\"))",
  },
} as const

type SnippetKey = keyof typeof SNIPPETS

export function StreamingCodeExample() {
  const [key, setKey] = React.useState<SnippetKey>("typescript")
  const snippet = SNIPPETS[key]

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <StreamingCode code={snippet.code} language={snippet.language} />
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Snippet language">
        {(Object.keys(SNIPPETS) as SnippetKey[]).map((entry) => (
          <Button
            key={entry}
            size="sm"
            variant={key === entry ? "secondary" : "ghost"}
            aria-pressed={key === entry}
            onClick={() => setKey(entry)}
          >
            {entry === "typescript" ? "TypeScript" : "Python"}
          </Button>
        ))}
      </div>
    </div>
  )
}

export default StreamingCodeExample
