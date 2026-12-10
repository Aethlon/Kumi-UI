import * as React from "react"

import { TomlView } from "@kumi/ui/toml-view"
import { Button } from "@kumi/ui/button"

const BASE = {
  title: "kumi-web",
  debug: true,
  ports: [8080, 8443],
  database: { host: "localhost", port: 5432, ssl: false },
  features: { streaming: true },
}

const PROD = {
  title: "kumi-web",
  debug: false,
  ports: [8080],
  database: { host: "db.prod.internal", port: 5432, ssl: true },
  features: { streaming: true, beta: true },
}

export default function TomlViewDemo() {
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
      <TomlView data={env === "dev" ? BASE : PROD} filename="kumi.toml" />
    </div>
  )
}
