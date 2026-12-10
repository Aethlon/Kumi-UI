import * as React from "react"

import { Button } from "@kumi/ui/button"
import { UserMessage, type UserMessageStatus } from "@kumi/ui/user-message"

const STATUSES: UserMessageStatus[] = ["sending", "sent", "delivered", "read"]

export default function UserMessageExample() {
  const [status, setStatus] = React.useState<UserMessageStatus>("read")

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <UserMessage time="08:42" status={status} meta={<span>· 2 replies</span>}>
        Ship the top 10 to the console.
      </UserMessage>
      <div className="flex flex-wrap items-center gap-1.5 px-1" role="group" aria-label="Delivery status">
        {STATUSES.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={value === status ? "secondary" : "ghost"}
            aria-pressed={value === status}
            onClick={() => setStatus(value)}
          >
            {value}
          </Button>
        ))}
      </div>
    </div>
  )
}
