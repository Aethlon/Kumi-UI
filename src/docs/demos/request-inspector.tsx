import { RequestInspector } from "@/components/ui/request-inspector"

export default function RequestInspectorDemo() {
  return (
    <RequestInspector
      method="POST"
      url="https://api.kumi.dev/v1/runs"
      status={201}
      durationMs={184}
      requestHeaders={{
        "content-type": "application/json",
        authorization: "Bearer ••••••••",
        "x-request-id": "REQ_7C21",
      }}
      requestBody={JSON.stringify(
        { agent: "relay-01", task: "fetch_telemetry", prompt: "Nightly sync" },
        null,
        2,
      )}
      responseHeaders={{
        "content-type": "application/json",
        location: "https://api.kumi.dev/v1/runs/RUN_013",
      }}
      responseBody={JSON.stringify(
        { run_id: "RUN_013", status: "running", queued_at: "08:41:32" },
        null,
        2,
      )}
    />
  )
}
