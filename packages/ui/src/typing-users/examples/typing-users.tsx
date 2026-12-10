import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TypingUsers } from "@kumi/ui/typing-users"

const NAMES = ["Miko Tanaka", "Keropunk", "Yuki Oni", "Ada Lovelace"]

export default function TypingUsersExample() {
  const [count, setCount] = React.useState(2)

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Typing options">
        {[0, 1, 2, 4].map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={count === value ? "default" : "secondary"}
            aria-pressed={count === value}
            className="min-h-9 sm:min-h-7"
            onClick={() => setCount(value)}
          >
            {value === 0 ? "Nobody" : `${value} typing`}
          </Button>
        ))}
      </div>
      <div className="flex min-h-8 items-center">
        <TypingUsers users={NAMES.slice(0, count)} emptyLabel="No one is typing" />
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {count} typing
      </p>
    </div>
  )
}
