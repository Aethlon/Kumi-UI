import * as React from "react"

import { FileReview, type FileReviewItem } from "@kumi/ui/file-review"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

const FILES: FileReviewItem[] = [
  { id: "f1", name: "runbook.md", meta: "12 KB / markdown" },
  { id: "f2", name: "telemetry-export.json", meta: "248 KB / json" },
  { id: "f3", name: "hero.png", meta: "1.2 MB / image" },
]

export default function FileReviewDemo() {
  const [files, setFiles] = React.useState<FileReviewItem[]>(FILES)
  const [last, setLast] = React.useState("none")
  return (
    <div className="grid w-full max-w-lg gap-3">
      <FileReview
        label="Uploads"
        value={files}
        onValueChange={setFiles}
        onStatusChange={(item, status) => setLast(`${item.name}: ${status}`)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => setFiles(FILES)}>
          Reset decisions
        </Button>
        <span className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
          Last decision
          <Badge variant="secondary" className="font-dotmatrix">
            {last}
          </Badge>
        </span>
      </div>
    </div>
  )
}
