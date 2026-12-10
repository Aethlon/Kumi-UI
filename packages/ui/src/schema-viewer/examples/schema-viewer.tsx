import { SchemaViewer } from "@kumi/ui/schema-viewer"

export default function SchemaViewerDemo() {
  return (
    <SchemaViewer
      title="Create invoice"
      description="Request body for POST /v1/invoices."
      fields={[
        { name: "customer_id", type: "string", required: true, description: "Workspace customer identifier" },
        { name: "amount_cents", type: "integer", required: true, description: "Total in minor currency units" },
        { name: "currency", type: "string", required: false, description: "ISO currency code", defaultValue: '"usd"' },
        { name: "idempotency_key", type: "string", required: false, description: "Dedupe key for retries" },
        { name: "legacy_ref", type: "string", required: false, description: "Replaced by customer_id", deprecated: true },
      ]}
    />
  )
}
