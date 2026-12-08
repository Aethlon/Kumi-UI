import { PlanViewer } from "@/components/ui/plan-viewer"

export default function PlanViewerDemo() {
  return (
    <PlanViewer
      title="Consolidate billing settings"
      goal="Merge the subscription and invoicing panels into one settings surface, keeping every existing route and deep link working."
      steps={[
        { title: "Audit current billing routes", detail: "14 routes", state: "done" },
        { title: "Draft the merged layout", detail: "~10 min", state: "done" },
        { title: "Implement the combined panel", state: "running" },
        { title: "Redirect legacy billing URLs", detail: "6 redirects", state: "pending" },
        { title: "Verify invoices and exports", state: "pending" },
      ]}
    />
  )
}
