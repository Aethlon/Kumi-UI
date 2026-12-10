import * as React from "react"

import { EventCard } from "@kumi/ui/event-card"

export default function EventCardDemo() {
  const [selected, setSelected] = React.useState("deploy")

  return (
    <div className="flex w-full max-w-xl flex-col gap-2.5">
      <EventCard
        kind="success"
        title="Deploy finished"
        description="kumi-web@1.4.2 is live in eu-west-1"
        time="08:42"
        meta="deploy_8821"
        selected={selected === "deploy"}
        onClick={() => setSelected("deploy")}
      />
      <EventCard
        kind="warning"
        title="Latency above budget"
        description="p95 on /v1/search crossed 800ms for 3 minutes"
        time="08:37"
        meta="alert_latency"
        selected={selected === "latency"}
        onClick={() => setSelected("latency")}
      />
      <EventCard
        kind="event"
        title="invoice.paid"
        description="inv_1042 settled for 42.00 USD"
        time="08:42"
        meta="webhook"
      />
    </div>
  )
}
