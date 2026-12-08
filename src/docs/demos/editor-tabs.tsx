import { useState } from "react"

import { EditorTabs } from "@/components/ui/editor-tabs"

export default function EditorTabsDemo() {
  const [tabs, setTabs] = useState([
    { id: "1", label: "settings.tsx", dirty: true },
    { id: "2", label: "tokens.ts" },
    { id: "3", label: "App.tsx" },
  ])
  return (
    <div className="w-full max-w-md rounded-2xl bg-muted/30 p-2">
      <EditorTabs tabs={tabs} onClose={(id) => setTabs((t) => t.filter((tab) => tab.id !== id))} />
    </div>
  )
}
