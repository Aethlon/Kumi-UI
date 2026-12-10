import * as React from "react"
import { Smiley } from "@phosphor-icons/react"

import { IconButton } from "@kumi/ui/icon-button"
import { MessageInput } from "@kumi/ui/message-input"

export default function MessageInputDemo() {
  const [value, setValue] = React.useState("")
  const [messages, setMessages] = React.useState<string[]>(["Running 5 late — grab a table."])
  const [emojiCount, setEmojiCount] = React.useState(0)

  function submit(text: string) {
    setMessages((current) => [...current.slice(-2), text])
    setValue("")
  }

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <div className="flex flex-col gap-1.5 px-1">
        {messages.map((message, index) => (
          <div key={index} className="flex justify-end">
            <p className="max-w-[88%] rounded-lg bg-muted px-3 py-2 text-sm font-normal text-foreground">
              {message}
            </p>
          </div>
        ))}
      </div>
      <MessageInput
        value={value}
        onValueChange={setValue}
        onSubmit={submit}
        leadingActions={
          <IconButton
            label="Insert emoji"
            icon={<Smiley size={16} weight="light" />}
            onClick={() => setEmojiCount((count) => count + 1)}
            className="size-9 shrink-0 sm:size-8"
          />
        }
      />
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        enter to send · emoji tapped {emojiCount}x
      </p>
    </div>
  )
}
