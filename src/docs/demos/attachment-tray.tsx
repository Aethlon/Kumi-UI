import { useState } from "react"

import { AttachmentTray } from "@/components/ui/attachment-tray"

export default function AttachmentTrayDemo() {
  const [items, setItems] = useState([
    { id: "1", name: "reference.png", meta: "1.2 MB" },
    { id: "2", name: "brief.md", meta: "8 KB" },
  ])
  return (
    <AttachmentTray
      attachments={items}
      onRemove={(id) => setItems((current) => current.filter((item) => item.id !== id))}
    />
  )
}
