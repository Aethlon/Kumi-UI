import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ChatInputBar } from "./chat-input-bar"
import { chatInputBarVariants } from "./chat-input-bar.variants"
import Example from "./examples/chat-input-bar"

describe("ChatInputBar", () => {
  it("submits trimmed text and clears when uncontrolled", () => {
    const onSubmit = vi.fn()
    render(<ChatInputBar placeholder="Message the room" onSubmit={onSubmit} />)
    const input = screen.getByLabelText("Message")
    fireEvent.change(input, { target: { value: "  hello room  " } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith("hello room")
    expect(input).toHaveValue("")
  })

  it("keeps send disabled for empty text", () => {
    render(<ChatInputBar onSubmit={vi.fn()} />)
    expect(screen.getByRole("button", { name: "Send message" })).toHaveProperty("disabled", true)
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "hi" } })
    expect(screen.getByRole("button", { name: "Send message" })).toHaveProperty("disabled", false)
  })

  it("fires the attach handler", () => {
    const onAttach = vi.fn()
    render(<ChatInputBar onAttach={onAttach} />)
    fireEvent.click(screen.getByRole("button", { name: "Attach file" }))
    expect(onAttach).toHaveBeenCalledTimes(1)
  })

  it("exposes variants", () => {
    expect(chatInputBarVariants({ variant: "borderless" })).toContain("bg-transparent")
    expect(chatInputBarVariants({ size: "sm" })).toContain("min-h-8")
  })
})

describe("ChatInputBarExample", () => {
  it("reports the sent text and count", () => {
    render(<Example />)
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "standup at 9" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(screen.getByText(/Sent: standup at 9 · 1 sent/)).toBeTruthy()
  })
})
