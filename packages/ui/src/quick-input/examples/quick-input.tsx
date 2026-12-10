import * as React from "react"

import { QuickInput } from "@kumi/ui/quick-input"

export function QuickInputExample() {
  const [sent, setSent] = React.useState<string[]>([])
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <QuickInput onSend={(value) => setSent((prev) => [...prev, value])} />
      <QuickInput variant="boxed" placeholder="Boxed variant…" onSend={(value) => setSent((prev) => [...prev, value])} />
      {sent.length > 0 ? (
        <ul aria-live="polite" className="flex flex-col gap-1">
          {sent.map((item, index) => (
            <li key={`${index}-${item}`} className="font-dotmatrix text-xs text-muted-foreground">
              sent · {item}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export default QuickInputExample
