import { useState } from "react"

import { ThreatCard } from "@kumi/ui/threat-card"

export function ThreatCardExample() {
  const [ack, setAck] = useState(false)
  return (
    <div className="grid w-full max-w-md gap-3">
      <ThreatCard
        title="Credential stuffing campaign"
        actor="APT-KESTREL"
        threatType="Account takeover"
        severity="high"
        confidence={86}
        status="Active"
        indicatorCount={142}
        description="Distributed login attempts against customer accounts from rotating proxies."
        acknowledged={ack}
        onAcknowledge={() => setAck(true)}
      />
      <ThreatCard title="Phishing kit reuse" actor="UNKNOWN" threatType="Social engineering" severity="medium" confidence={64} indicatorCount={18} />
    </div>
  )
}

export default ThreatCardExample
