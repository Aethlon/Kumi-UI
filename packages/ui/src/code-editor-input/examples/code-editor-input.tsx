import * as React from "react"

import { CodeEditorInput } from "@kumi/ui/code-editor-input"
import { Button } from "@kumi/ui/button"

const SAMPLE = "export function greet(name: string) {\n  return `hello ${name}`\n}"

export default function CodeEditorInputDemo() {
  const [code, setCode] = React.useState(SAMPLE)
  const [disabled, setDisabled] = React.useState(false)
  return (
    <div className="grid w-full max-w-lg gap-3">
      <CodeEditorInput label="Snippet" language="ts" value={code} onValueChange={setCode} disabled={disabled} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable code" : "Disable code"}
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setCode(SAMPLE)}>
          Reset snippet
        </Button>
      </div>
    </div>
  )
}
