import { useState } from "react"

import { ConfidenceList, type ConfidenceItem } from "@kumi/ui/confidence-list"

import { Button } from "../../button/button"

const ITEMS: ConfidenceItem[] = [
  { id: "a", label: "Invoice #A-1042", confidence: 94, detail: "Extraction" },
  { id: "b", label: "Contract clause 4.2", confidence: 71, detail: "Classification" },
  { id: "c", label: "Support transcript 881", confidence: 43, detail: "Sentiment" },
  { id: "d", label: "Receipt upload", confidence: 28, detail: "OCR quality" },
]

export function ConfidenceListExample() {
  const [reviewOnly, setReviewOnly] = useState(false)
  const items = reviewOnly ? ITEMS.filter((item) => item.confidence < 50) : ITEMS
  return (
    <div className="grid w-full max-w-md gap-3">
      <ConfidenceList title="Extraction confidence" items={items} />
      <div className="flex justify-end">
        <Button type="button" size="sm" variant="outline" aria-pressed={reviewOnly} onClick={() => setReviewOnly((v) => !v)}>
          {reviewOnly ? "Show all items" : "Needs review only"}
        </Button>
      </div>
    </div>
  )
}

export default ConfidenceListExample
