import { EnvViewer } from "@/components/ui/env-viewer"

export default function EnvViewerDemo() {
  return (
    <EnvViewer
      variables={[
        { key: "AETHLON_API_URL", value: "https://api.kumi.dev" },
        { key: "RELAY_REGION", value: "eu-west-1" },
        { key: "OPENAI_API_KEY", value: "sk-kumi-7f3k9d2", secret: true },
        { key: "WEBHOOK_SECRET", value: "whsec_grid_42", secret: true },
      ]}
    />
  )
}
