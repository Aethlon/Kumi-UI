import * as React from "react"

import { TokenInput } from "@kumi/ui/token-input"
import { Badge } from "@kumi/ui/badge"

export default function TokenInputDemo() {
  const [tokens, setTokens] = React.useState<string[]>(["agent-7", "run-204"])
  return (
    <div className="grid w-full max-w-md gap-3">
      <TokenInput label="Run tokens" tokens={tokens} onTokensChange={setTokens} maxTokens={8} />
      <p className="flex flex-wrap items-center gap-1.5 text-xs font-normal text-muted-foreground">
        Tokens
        {tokens.map((t) => (
          <Badge key={t} variant="secondary" className="font-dotmatrix">{t}</Badge>
        ))}
      </p>
      <TokenInput label="Disabled" defaultTokens={["locked"]} disabled />
    </div>
  )
}
