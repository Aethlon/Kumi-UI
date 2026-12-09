import * as React from "react"

import { PromptGallery } from "@kumi/ui/prompt-gallery"

function PromptGalleryExample() {
  const [used, setUsed] = React.useState("")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <PromptGallery
        onUse={(item) => setUsed(item.prompt)}
        onCopy={(item) => setUsed(`Copied: ${item.prompt}`)}
      />
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {used ? used.toUpperCase() : "PICK A CATEGORY CHIP, THEN USE OR COPY A PROMPT"}
      </p>
    </div>
  )
}

export { PromptGalleryExample }
export default PromptGalleryExample
