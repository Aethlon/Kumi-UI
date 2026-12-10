import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MessageInput } from "./message-input"
import { messageInputVariants } from "./message-input.variants"

afterEach(cleanup)

describe("MessageInput", () => {
  it("renders a labelled single-line field", () => {
    render(<MessageInput />)
    expect(screen.getByLabelText("Message")).toBeTruthy()
    expect(screen.getByPlaceholderText("Message…")).toBeTruthy()
  })

  it("submits trimmed text on form submit and clears", () => {
    const onSubmit = vi.fn()
    const { container } = render(<MessageInput onSubmit={onSubmit} />)
    const field = screen.getByLabelText("Message") as HTMLInputElement
    fireEvent.change(field, { target: { value: "  on my way  " } })
    fireEvent.submit(container.querySelector('[data-slot="message-input"]') as HTMLFormElement)
    expect(onSubmit).toHaveBeenCalledWith("on my way")
    expect(field.value).toBe("")
  })

  it("never submits an empty message", () => {
    const onSubmit = vi.fn()
    const { container } = render(<MessageInput onSubmit={onSubmit} />)
    fireEvent.submit(container.querySelector('[data-slot="message-input"]') as HTMLFormElement)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it("disables send while empty, enables with text, reports edits", () => {
    const onValueChange = vi.fn()
    const { rerender } = render(
      <MessageInput value="" onValueChange={onValueChange} onSubmit={() => {}} />
    )
    expect((screen.getByRole("button", { name: "Send message" }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "hi" } })
    expect(onValueChange).toHaveBeenCalledWith("hi")
    rerender(<MessageInput value="hi" onValueChange={onValueChange} onSubmit={() => {}} />)
    expect((screen.getByRole("button", { name: "Send message" }) as HTMLButtonElement).disabled).toBe(false)
  })

  it("messageInputVariants maps minimal to a borderless row", () => {
    expect(messageInputVariants({ variant: "minimal" })).toContain("border-transparent")
    expect(messageInputVariants({ variant: "default" })).toContain("border-border/35")
  })
})
