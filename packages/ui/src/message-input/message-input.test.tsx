import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MessageInput } from "./message-input"
import Example from "./examples/message-input"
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

  it("marks empty and filled states with 44px touch targets", () => {
    const { container } = render(<MessageInput />)
    const form = container.querySelector('[data-slot="message-input"]') as HTMLElement
    expect(form.getAttribute("data-state")).toBe("empty")
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "hi" } })
    expect(form.getAttribute("data-state")).toBe("filled")
    expect((screen.getByLabelText("Message") as HTMLElement).className).toContain("max-sm:min-h-11")
    expect(screen.getByRole("button", { name: "Send message" }).className).toContain("max-sm:size-11")
  })

  it("living example marks its autoplay state and hands over on interaction", () => {
    render(<Example />)
    const root = document.querySelector("[data-autoplay]") as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
