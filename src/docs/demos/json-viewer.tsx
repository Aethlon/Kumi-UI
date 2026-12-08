import { JsonViewer } from "@/components/ui/json-viewer"

export default function JsonViewerDemo() {
  return (
    <JsonViewer
      title="Run payload"
      data={{
        run_id: "RUN_013",
        status: "running",
        agent: "planner",
        live: true,
        tokens: { input: 1284, output: 512 },
        targets: ["relay-07", "relay-12"],
      }}
    />
  )
}
