import * as React from "react"

import { YamlView } from "@kumi/ui/yaml-view"
import { Button } from "@kumi/ui/button"

const DEV = {
  service: "kumi-web",
  replicas: 2,
  ports: [8080, 8443],
  database: { host: "db.internal", port: 5432, ssl: true },
  features: { streaming: true, beta: false },
}

const PROD = {
  service: "kumi-web",
  replicas: 6,
  ports: [8080],
  database: { host: "db.prod.internal", port: 5432, ssl: true },
  features: { streaming: true, beta: true },
}

export default function YamlViewDemo() {
  const [env, setEnv] = React.useState<"dev" | "prod">("dev")

  return (
    <div className="flex w-full max-w-xl flex-col items-start gap-3">
      <div className="flex gap-2" role="group" aria-label="Environment">
        <Button variant={env === "dev" ? "default" : "ghost"} size="sm" onClick={() => setEnv("dev")}>
          dev
        </Button>
        <Button variant={env === "prod" ? "default" : "ghost"} size="sm" onClick={() => setEnv("prod")}>
          prod
        </Button>
      </div>
      <YamlView data={env === "dev" ? DEV : PROD} filename={`${env}.yaml`} />
    </div>
  )
}
