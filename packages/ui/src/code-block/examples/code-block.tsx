import { CodeBlock } from "@kumi/ui/code-block"
import { useDemoValues } from "@kumi/ui/playground"

type CodeBlockValues = { showLineNumbers: boolean; highlight: boolean }

export default function CodeBlockDemo() {
  const v = useDemoValues<CodeBlockValues>("code-block")

  return (
    <CodeBlock
      filename="settings.tsx"
      language="tsx"
      showLineNumbers={v.showLineNumbers}
      highlightLines={v.highlight ? [2] : []}
      code={'import { Button } from "@kumi/ui/button"\n\nexport function Settings() {\n  return <Button>Save changes</Button>\n}'}
    />
  )
}
