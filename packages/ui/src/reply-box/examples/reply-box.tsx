import * as React from "react"

import { ReplyBox } from "@kumi/ui/reply-box"

export default function ReplyBoxExample() {
  const [quote, setQuote] = React.useState(true)
  const [sent, setSent] = React.useState<string[]>([])
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      {quote ? (
        <ReplyBox
          quotedAuthor="Mara Voss"
          quotedText="The relay dropped twice last night; can we confirm the deploy window before I page the on-call?"
          quotedTime="08:42"
          placeholder="Reply to Mara\u2026"
          onQuoteRemove={() => setQuote(false)}
          onCancel={() => setSent((c) => [...c, "cancelled"])}
          onSubmit={(text) => setSent((c) => [...c, text])}
        />
      ) : (
        <p className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground">
          Quote removed.{" "}
          <button type="button" className="underline underline-offset-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50" onClick={() => setQuote(true)}>
            Restore quote
          </button>
        </p>
      )}
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Sent replies">
          {sent.map((line, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
