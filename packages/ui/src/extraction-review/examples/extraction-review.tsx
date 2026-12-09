import { ExtractionReview } from "@kumi/ui/extraction-review"

export default function ExtractionReviewDemo() {
  return (
    <ExtractionReview
      fields={[
        { id: "e1", field: "Invoice ID", value: "INV-2026-0884", sourceExcerpt: "Billing Ref: INV-2026-0884 / Net 30", confidence: 0.99 },
        { id: "e2", field: "Due date", value: "2026-12-31", sourceExcerpt: "Payment due prior to year close Dec 31.", confidence: 0.94 },
        { id: "e3", field: "Tax rate", value: "8.25%", sourceExcerpt: "Subtotal includes municipal surcharge 8.25%.", confidence: 0.78 },
      ]}
    />
  )
}
