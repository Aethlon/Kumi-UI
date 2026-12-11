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

  it("reports the bubble count and tracks appended bubbles", () => {
    const { container, rerender } = render(
      <MessageBubbleGroup label="Assistant">
        <ChatBubble tone="assistant">Only bubble</ChatBubble>
      </MessageBubbleGroup>,
    )
    const root = container.querySelector('[data-slot="message-bubble-group"]')
    expect(root?.getAttribute("data-count")).toBe("1")
    rerender(
      <MessageBubbleGroup label="Assistant">
        <ChatBubble tone="assistant">Only bubble</ChatBubble>
        <ChatBubble tone="assistant">Appended bubble</ChatBubble>
      </MessageBubbleGroup>,
    )
    expect(root?.getAttribute("data-count")).toBe("2")
  })

  it("truncates a long label and keeps the timestamp tabular at narrow widths", () => {
    const { container } = render(
      <MessageBubbleGroup label="A very long sender name that must truncate" time="08:41">
        <ChatBubble tone="assistant">Bubble</ChatBubble>
      </MessageBubbleGroup>,
    )
    expect(screen.getByText("A very long sender name that must truncate").className).toContain("truncate")
    expect(screen.getByText("08:41").className).toContain("tabular-nums")
    expect(container.querySelector('[data-slot="message-bubble-group"]')?.className).toContain("min-w-0")
  })
})

describe("MessageBubbleGroupExample", () => {
  it("starts with one bubble and hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(container.querySelector('[data-slot="message-bubble-group"]')?.getAttribute("data-count")).toBe("1")
    expect(screen.getByText("Indexed the telemetry handbook.")).toBeTruthy()
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
