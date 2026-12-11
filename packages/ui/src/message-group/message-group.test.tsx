import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AssistantMessage } from "../assistant-message/assistant-message"
import { MessageGroup } from "./message-group"
import { messageGroupVariants } from "./message-group.variants"
import Example from "./examples/message-group"

describe("MessageGroup", () => {
  it("renders a sender header above grouped rows", () => {
    const { container } = render(
      <MessageGroup label="Support" time="08:41" initials="AM">
        <AssistantMessage>Grouped turn</AssistantMessage>
      </MessageGroup>,
    )
    expect(container.querySelector('[data-slot="message-group"]')).toBeTruthy()
    expect(screen.getByText("Support")).toBeTruthy()
    expect(screen.getByText("08:41")).toBeTruthy()
    expect(screen.getByText("Grouped turn")).toBeTruthy()
  })

  it("renders a centered divider header", () => {
    const { container } = render(
      <MessageGroup divider label="Today">
        <AssistantMessage>After divider</AssistantMessage>
      </MessageGroup>,
    )
    expect(container.querySelector('[data-slot="message-group"] .bg-border\\/35')).toBeTruthy()
    expect(screen.getByText("Today")).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(messageGroupVariants({ variant: "divided" })).toContain("border-border/35")
    expect(messageGroupVariants({ align: "end" })).toContain("items-end")
  })

  it("reports divider state and child count for state assertions", () => {
    const { container, rerender } = render(
      <MessageGroup label="Support">
        <AssistantMessage>One</AssistantMessage>
      </MessageGroup>,
    )
    const root = container.querySelector('[data-slot="message-group"]')
    expect(root?.getAttribute("data-divider")).toBeNull()
    expect(root?.getAttribute("data-count")).toBe("1")
    rerender(
      <MessageGroup divider label="Today">
        <AssistantMessage>One</AssistantMessage>
        <AssistantMessage>Two</AssistantMessage>
      </MessageGroup>,
    )
    expect(root?.getAttribute("data-divider")).toBe("true")
    expect(root?.getAttribute("data-count")).toBe("2")
  })
})

describe("MessageGroupExample", () => {
  it("starts with a sender header and hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const host = container.firstElementChild as HTMLElement
    expect(screen.getAllByText("Assistant").length).toBeGreaterThan(0)
    expect(screen.getByText(/Header \/ sender · assistant/)).toBeTruthy()
    expect(host.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(host)
    expect(host.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
