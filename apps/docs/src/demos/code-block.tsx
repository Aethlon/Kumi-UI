import { CodeBlock } from "@kumi/ui/code-block"
import { useDemoValues } from "../playground"

type CodeBlockValues = { showLineNumbers: boolean; highlight: boolean }

export default function CodeBlockDemo() {
  const v = useDemoValues<CodeBlockValues>("code-block")

  return (
    <CodeBlock
      filename="settings.tsx"
      language="tsx"
      showLineNumbers={v.showLineNumbers}
      highlightLines={v.highlight ? [2] : []}
      code={'import { tokens } from "@/tokens"\n\nexport const accent = tokens.brand\n\nexport function Settings() {\n  return <Panel accent={accent} />\n}'}
    />
  )
}
