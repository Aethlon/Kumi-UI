import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AssistantMessage } from "../assistant-message/assistant-message"
import { ChatThread } from "./chat-thread"
import { chatThreadVariants } from "./chat-thread.variants"
import Example from "./examples/chat-thread"

const replies = <AssistantMessage>Thread reply</AssistantMessage>

describe("ChatThread", () => {
  it("renders parent and indented replies with a count toggle", () => {
    const { container } = render(
      <ChatThread replyCount={3} replies={replies}>
        <AssistantMessage>Parent turn</AssistantMessage>
      </ChatThread>,
    )
    expect(container.querySelector('[data-slot="chat-thread"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="chat-thread-replies"]')).toBeTruthy()
    expect(screen.getByText("Parent turn")).toBeTruthy()
    expect(screen.getByText("Thread reply")).toBeTruthy()
    expect(screen.getByRole("button", { name: /3 replies/ })).toBeTruthy()
  })

  it("collapses replies from the toggle", () => {
    const onOpenChange = vi.fn()
    render(
      <ChatThread replyCount={1} replies={replies} onOpenChange={onOpenChange}>
        <AssistantMessage>Parent turn</AssistantMessage>
      </ChatThread>,
    )
    const toggle = screen.getByRole("button", { name: /1 reply/ })
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByText("Thread reply")).toBeNull()
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("exposes variants", () => {
    expect(chatThreadVariants({ variant: "quiet" })).toContain("border-transparent")
  })
})

describe("ChatThreadExample", () => {
  it("toggles reply visibility", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /2 replies/ }))
    expect(screen.queryByText("Top hit is relay-heartbeat.md.")).toBeNull()
  })
})
