import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChatBubble } from "../chat-bubble/chat-bubble"
import { MessageBubbleGroup } from "./message-bubble-group"
import { messageBubbleGroupVariants } from "./message-bubble-group.variants"
import Example from "./examples/message-bubble-group"

describe("MessageBubbleGroup", () => {
  it("renders label, time and stacked bubbles", () => {
    const { container } = render(
      <MessageBubbleGroup label="Assistant" time="08:41">
        <ChatBubble tone="assistant">First bubble</ChatBubble>
        <ChatBubble tone="assistant">Second bubble</ChatBubble>
      </MessageBubbleGroup>,
    )
    expect(container.querySelector('[data-slot="message-bubble-group"]')).toBeTruthy()
    expect(screen.getByText("Assistant")).toBeTruthy()
    expect(screen.getByText("First bubble")).toBeTruthy()
    expect(screen.getByText("Second bubble")).toBeTruthy()
  })

  it("aligns the group to the end", () => {
    const { container } = render(
      <MessageBubbleGroup align="end">
        <ChatBubble tone="user">End group</ChatBubble>
      </MessageBubbleGroup>,
    )
    expect(container.querySelector('[data-slot="message-bubble-group"]')?.getAttribute("data-align")).toBe("end")
    expect(container.querySelector('[data-slot="bubble-group"]')?.className).toContain("items-end")
  })

  it("exposes variants", () => {
    expect(messageBubbleGroupVariants({ variant: "compact" })).toContain("gap-1.5")
    expect(messageBubbleGroupVariants({ align: "end" })).toContain("items-end")
  })
})

describe("MessageBubbleGroupExample", () => {
  it("appends a bubble from the button", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Add bubble" }))
    expect(screen.getByText("Scored 128 chunks, kept the top 10.")).toBeTruthy()
  })
})
