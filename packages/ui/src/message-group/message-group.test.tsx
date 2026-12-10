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
})

describe("MessageGroupExample", () => {
  it("switches to a divider header", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Divider header" }))
    expect(screen.getByText("Today")).toBeTruthy()
  })
})
