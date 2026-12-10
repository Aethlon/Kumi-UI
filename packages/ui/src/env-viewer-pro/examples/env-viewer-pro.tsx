import { EnvViewerPro } from "@kumi/ui/env-viewer-pro"

export default function EnvViewerProDemo() {
  return (
    <EnvViewerPro
      title="Production environment"
      variables={[
        { key: "APP_ENV", value: "production", group: "app", description: "Runtime environment name" },
        { key: "AETHLON_API_URL", value: "https://api.kumi.dev", group: "app", description: "Public API base URL" },
        { key: "DATABASE_URL", value: "postgres://db.internal:5432/kumi", group: "data", description: "Primary Postgres DSN" },
        { key: "OPENAI_API_KEY", value: "sk-kumi-7f3k9d2", group: "ai", secret: true, description: "Model provider key" },
        { key: "WEBHOOK_SECRET", value: "whsec_grid_42", group: "app", secret: true, description: "Delivery signing secret" },
      ]}
    />
  )
}
