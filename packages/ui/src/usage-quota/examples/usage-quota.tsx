import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { UsageQuota } from "@kumi/ui/usage-quota"

export function UsageQuotaExample() {
  const [tokensUsed, setTokensUsed] = useState(1_240_000)
  return (
    <div className="grid w-full max-w-md gap-3">
      <UsageQuota
        quotas={[
          { id: "tokens", label: "Tokens", used: tokensUsed, limit: 2_000_000, unit: "tok", resetLabel: "Resets 1 Jul" },
          { id: "requests", label: "Requests", used: 3420, limit: 5000, unit: "req", resetLabel: "Resets 1 Jul" },
        ]}
      />
      <div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setTokensUsed((v) => Math.min(2_200_000, v + 120_000))}
        >
          Consume 120K tokens
        </Button>
      </div>
    </div>
  )
}

export default UsageQuotaExample
