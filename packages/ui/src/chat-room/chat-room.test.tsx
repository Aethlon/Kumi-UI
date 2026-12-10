import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AssistantMessage } from "../assistant-message/assistant-message"
import { ChatRoom } from "./chat-room"
import { chatRoomVariants } from "./chat-room.variants"
import Example from "./examples/chat-room"

describe("ChatRoom", () => {
  it("composes header, list and input bar", () => {
    const onSend = vi.fn()
    const { container } = render(
      <ChatRoom title="Design ops" presence="online" onSend={onSend}>
        <AssistantMessage>Seed turn</AssistantMessage>
      </ChatRoom>,
    )
    expect(container.querySelector('[data-slot="chat-room"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="chat-header"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="message-list"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="chat-footer"]')).toBeTruthy()
    expect(screen.getByText("Design ops")).toBeTruthy()
    expect(screen.getByText("Seed turn")).toBeTruthy()
  })

  it("forwards sent text to onSend", () => {
    const onSend = vi.fn()
    render(<ChatRoom title="Room" onSend={onSend} />)
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "hello room" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSend).toHaveBeenCalledWith("hello room")
  })

  it("exposes variants", () => {
    expect(chatRoomVariants({ variant: "framed" })).toContain("rounded-2xl")
    expect(chatRoomVariants({ variant: "plain" })).toBeTruthy()
  })
})

describe("ChatRoomExample", () => {
  it("appends user and assistant turns on send", () => {
    render(<Example />)
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "standup moved to 9" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(screen.getByText("standup moved to 9")).toBeTruthy()
    expect(screen.getByText("Got it — noted: standup moved to 9")).toBeTruthy()
  })
})
