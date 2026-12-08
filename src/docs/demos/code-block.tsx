import { CodeBlock } from "@/components/ui/code-block"

export default function CodeBlockDemo() {
  return (
    <CodeBlock
      filename="settings.tsx"
      language="tsx"
      highlightLines={[2]}
      code={'import { tokens } from "@/tokens"\n\nexport const accent = tokens.brand\n\nexport function Settings() {\n  return <Panel accent={accent} />\n}'}
    />
  )
}
