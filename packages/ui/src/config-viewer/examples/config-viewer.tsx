import { ConfigViewer } from "@kumi/ui/config-viewer"

export default function ConfigViewerDemo() {
  return (
    <ConfigViewer
      title="kumi-web config"
      config={{
        server: { host: "0.0.0.0", port: 8080, tls: true },
        database: { host: "db.internal", port: 5432, pool: 12 },
        features: { streaming: true, beta: false },
      }}
    />
  )
}
