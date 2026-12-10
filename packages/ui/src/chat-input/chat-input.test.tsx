import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChatInput } from "./chat-input"
import { chatInputVariants } from "./chat-input.variants"

afterEach(cleanup)

describe("ChatInput", () => {
  it("renders a labelled message field with keyboard hints", () => {
    render(<ChatInput />)
    expect(screen.getByLabelText("Message")).toBeTruthy()
    expect(screen.getByText("send")).toBeTruthy()
  })

  it("submits on Enter and clears uncontrolled text", () => {
    const onSubmit = vi.fn()
    render(<ChatInput onSubmit={onSubmit} />)
    const field = screen.getByLabelText("Message") as HTMLTextAreaElement
    fireEvent.change(field, { target: { value: "  see you at 9  " } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onSubmit).toHaveBeenCalledWith("see you at 9")
    expect(field.value).toBe("")
  })

  it("disables send while empty and enables after typing", () => {
    const { rerender } = render(<ChatInput value="" onValueChange={() => {}} onSubmit={() => {}} />)
    expect((screen.getByRole("button", { name: "Send message" }) as HTMLButtonElement).disabled).toBe(true)
    rerender(<ChatInput value="hi" onValueChange={() => {}} onSubmit={() => {}} />)
    expect((screen.getByRole("button", { name: "Send message" }) as HTMLButtonElement).disabled).toBe(false)
  })

  it("shows attachments and removes them from internal state", () => {
    vi.useFakeTimers()
    const { container } = render(
      <ChatInput
        defaultAttachments={[{ id: "a1", name: "photo.png", meta: "2 MB" }]}
      />
    )
    expect(screen.getByText("photo.png")).toBeTruthy()
    const reveal = container.querySelector('[data-slot="chat-input-attachments"]') as HTMLElement
    expect(reveal.className).toContain("[grid-template-rows:1fr]")
    expect(reveal.getAttribute("aria-hidden")).toBe("false")
    fireEvent.click(screen.getByRole("button", { name: "Remove photo.png" }))
    act(() => {
      vi.advanceTimersByTime(250)
    })
    expect(screen.queryByText("photo.png")).toBeNull()
    expect(reveal.className).toContain("[grid-template-rows:0fr]")
    expect(reveal.getAttribute("aria-hidden")).toBe("true")
    vi.useRealTimers()
  })

  it("contains scrolling and keeps the field labelled", () => {
    const { container } = render(<ChatInput />)
    const field = screen.getByLabelText("Message")
    expect(field.className).toContain("overscroll-contain")
    const root = container.querySelector('[data-slot="chat-input"]') as HTMLElement
    expect(root.getAttribute("data-attachments")).toBe("closed")
  })

  it("fires attach and mic handlers", () => {
    const onAttach = vi.fn()
    const onMic = vi.fn()
    render(<ChatInput onAttach={onAttach} onMic={onMic} />)
    fireEvent.click(screen.getByRole("button", { name: "Attach a file" }))
    fireEvent.click(screen.getByRole("button", { name: "Voice input" }))
    expect(onAttach).toHaveBeenCalledTimes(1)
    expect(onMic).toHaveBeenCalledTimes(1)
  })

  it("chatInputVariants maps flush to a docked pane edge", () => {
    expect(chatInputVariants({ variant: "flush" })).toContain("border-t")
    expect(chatInputVariants({ variant: "flush" })).toContain("rounded-none")
  })
})
