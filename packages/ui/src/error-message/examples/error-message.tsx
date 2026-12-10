import * as React from "react"

import { ErrorMessage } from "@kumi/ui/error-message"

export default function ErrorMessageExample() {
  const [attempts, setAttempts] = React.useState(0)
  const recovered = attempts >= 2

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {recovered ? (
        <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground">
          Message sent on attempt {attempts}.
        </p>
      ) : (
        <ErrorMessage
          sender="You"
          time="08:43"
          avatarLabel="YO"
          title="Couldn't send"
          message={
            attempts === 0
              ? "The relay dropped the packet. Nothing was delivered."
              : "Still unreachable. One more try should clear it."
          }
          retryLabel={attempts === 0 ? "Retry" : "Retry again"}
          onRetry={() => setAttempts((count) => count + 1)}
        />
      )}
      <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        attempts: {String(attempts).padStart(2, "0")}
      </span>
    </div>
  )
}
