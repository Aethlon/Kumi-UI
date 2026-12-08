import { CodeEditor } from "@/components/ui/code-editor"

export default function CodeEditorDemo() {
  return (
    <CodeEditor
      filename="relay-card.tsx"
      defaultValue={'export function RelayCard() {\n  return <Status tone="live" />\n}'}
    />
  )
}
