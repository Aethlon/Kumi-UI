import * as React from "react"

import { Bubble, BubbleContent } from "@kumi/ui/bubble"
import { MessageActions } from "@kumi/ui/message-actions"
import { Message, MessageContent } from "@kumi/ui/message"

const TEXT =
  "Indexing complete: 128 chunks scored, 10 kept and stored with citations."

export default function MessageActionsDemo() {
  const [last, setLast] = React.useState("No interaction yet")

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4">
      <Message>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>{TEXT}</BubbleContent>
          </Bubble>
          <MessageActions
            text={TEXT}
            revealOnHover={false}
            onCopy={() => setLast("Copied to clipboard")}
            onRegenerate={() => setLast("Regenerating response")}
            onFeedback={(feedback) =>
              setLast(
                feedback === "good"
                  ? "Marked helpful"
                  : feedback === "bad"
                    ? "Marked not helpful"
                    : "Feedback cleared"
              )
            }
          />
        </MessageContent>
      </Message>
      <p
        aria-live="polite"
        className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
      >
        {last}
      </p>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Inside a <code className="font-dotmatrix text-[0.7rem]">Message</code>{" "}
        the row fades in on hover; on touch it stays visible. Copy, retry and
        feedback all report their state.
      </p>
    </div>
  )
}
