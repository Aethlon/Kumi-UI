import { ApiPlayground } from "@/components/ui/api-playground"

export default function ApiPlaygroundDemo() {
  return (
    <ApiPlayground
      defaultUrl="https://api.kumi.dev/v1/runs/RUN_013"
      onSend={async (method, url) =>
        JSON.stringify({ method, url, run_id: "RUN_013", status: "running" }, null, 2)
      }
    />
  )
}
