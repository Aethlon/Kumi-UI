import * as React from "react"

import { Button } from "@/components/ui/button"
import { QuoteReply } from "@/components/ui/quote-reply"

export default function QuoteReplyDemo() {
  const [showQuote, setShowQuote] = React.useState(true)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {showQuote ? (
        <QuoteReply
          author="Maya Chen"
          text="Let's move the launch to Thursday — the registry lag is fixed, but I want one clean day of soak before we announce."
          onRemove={() => setShowQuote(false)}
        />
      ) : (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowQuote(true)}
          className="w-fit"
        >
          Quote again
        </Button>
      )}
      <p className="text-sm font-normal text-foreground">
        Agreed — Thursday morning, after the overnight metrics check.
      </p>
    </div>
  )
}
