import { useState } from "react"

import { CodeReviewBar } from "@kumi/ui/code-review-bar"

export function CodeReviewBarExample() {
  const [lastAction, setLastAction] = useState("No action taken yet")
  return (
    <div className="grid w-full max-w-md gap-4">
      <CodeReviewBar
        onApprove={() => setLastAction("Approve submitted")}
        onRequestChanges={() => setLastAction("Changes requested")}
        onComment={() => setLastAction("Comment composer opened")}
      />
      <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground" role="status">
        LAST ACTION: {lastAction.toUpperCase()}
      </p>
      <CodeReviewBar title="Closed review" disabled />
    </div>
  )
}

export default CodeReviewBarExample
