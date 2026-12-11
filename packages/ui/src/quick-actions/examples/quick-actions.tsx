import * as React from "react"
import {
  FileTextIcon as FileText,
  PaperPlaneTiltIcon as PaperPlaneTilt,
  PlusIcon as Plus,
  UploadSimpleIcon as UploadSimple,
} from "@kumi/icons"

import { QuickActions } from "@kumi/ui/quick-actions"

export default function QuickActionsDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <QuickActions
        onAction={(id) => setLast(id)}
        actions={[
          { id: "new-relay", label: "New relay", description: "Start a fresh node", icon: <Plus weight="light" aria-hidden="true" /> },
          { id: "invite", label: "Invite", description: "Add a teammate", icon: <PaperPlaneTilt weight="light" aria-hidden="true" /> },
          { id: "import", label: "Import", description: "Bring a config in", icon: <UploadSimple weight="light" aria-hidden="true" /> },
          { id: "report", label: "Report", description: "Export this view", icon: <FileText weight="light" aria-hidden="true" />, disabled: true },
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
