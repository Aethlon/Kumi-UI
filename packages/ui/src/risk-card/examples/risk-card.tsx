import { useState } from "react"

import { RiskCard } from "@kumi/ui/risk-card"

export function RiskCardExample() {
  const [ack, setAck] = useState(false)
  return (
    <div className="grid w-full max-w-md gap-3">
      <RiskCard
        title="Single-region dependency"
        level="high"
        description="Checkout fails over to one region during peak traffic."
        mitigation="Add a second active region and rehearse failover monthly."
        likelihood={7}
        impact={9}
        acknowledged={ack}
        onAcknowledge={() => setAck(true)}
      />
      <RiskCard title="Expired certificate" level="low" description="Internal tooling certificate renews automatically." likelihood={2} impact={4} />
    </div>
  )
}

export default RiskCardExample
