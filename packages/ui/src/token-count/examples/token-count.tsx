import * as React from "react"

import { TokenCount } from "@kumi/ui/token-count"

export function TokenCountExample() {
  const [text, setText] = React.useState("Summarise the attached report in five bullets.")
  const [tokens, setTokens] = React.useState(0)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <TokenCount
        value={text}
        maxTokens={128}
        label="Prompt"
        onChange={(next, nextTokens) => {
          setText(next)
          setTokens(nextTokens)
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        lastTokens={tokens} · budget=128
      </p>
      <p className="text-sm font-normal text-muted-foreground">
        Estimates use ~4 characters per token. They are for budgeting, not billing.
      </p>
    </div>
  )
}

export default TokenCountExample
