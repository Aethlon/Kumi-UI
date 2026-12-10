import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { UserMessage } from "../user-message/user-message"
import { MessageList } from "./message-list"
import { messageListVariants } from "./message-list.variants"
import Example from "./examples/message-list"

describe("MessageList", () => {
  it("renders messages inside a polite log region", () => {
    const { container } = render(
      <MessageList>
        <UserMessage>Logged turn</UserMessage>
      </MessageList>,
    )
    expect(container.querySelector('[data-slot="message-list"]')).toBeTruthy()
    const log = screen.getByRole("log", { name: "Messages" })
    expect(log.getAttribute("aria-relevant")).toBe("additions")
    expect(screen.getByText("Logged turn")).toBeTruthy()
  })

  it("shows an empty label without messages", () => {
    render(<MessageList />)
    expect(screen.getByText("No messages yet")).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(messageListVariants({ variant: "framed" })).toContain("border-border/35")
    expect(messageListVariants({ density: "compact" })).toContain("gap-2")
  })
})

describe("MessageListExample", () => {
  it("appends a message and updates the count", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Add message" }))
    expect(screen.getByText("Message 2 appended.")).toBeTruthy()
    expect(screen.getByText("2 in list")).toBeTruthy()
  })
})
