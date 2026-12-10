import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ReplyBox } from "./reply-box"
import Example from "./examples/reply-box"

describe("ReplyBox", () => {
  it("renders the quoted message and reply field", () => {
    render(<ReplyBox quotedAuthor="Mara Voss" quotedText="Confirm the deploy window?" quotedTime="08:42" />)
    expect(screen.getByText("Mara Voss")).toBeTruthy()
    expect(screen.getByText("Confirm the deploy window?")).toBeTruthy()
    expect(screen.getByLabelText("Prompt")).toBeTruthy()
  })

  it("submits the trimmed reply", () => {
    const onSubmit = vi.fn()
    render(<ReplyBox quotedAuthor="Mara" quotedText="quoted" onSubmit={onSubmit} />)
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "Ship it" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith("Ship it")
  })

  it("removes the quote and cancels on request", () => {
    const onQuoteRemove = vi.fn()
    const onCancel = vi.fn()
    render(<ReplyBox quotedAuthor="Mara" quotedText="quoted" onQuoteRemove={onQuoteRemove} onCancel={onCancel} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove quoted message" }))
    expect(onQuoteRemove).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }))
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it("gives quote and cancel controls press feedback plus 44px touch targets", () => {
    render(<ReplyBox quotedAuthor="Mara" quotedText="quoted" onQuoteRemove={() => undefined} onCancel={() => undefined} />)
    const remove = screen.getByRole("button", { name: "Remove quoted message" })
    expect(remove.className).toContain("active:scale-[0.98]")
    expect(remove.className).toContain("max-sm:min-h-11")
    expect(remove.className).toContain("motion-reduce:transition-none")
    expect(screen.getByRole("button", { name: "Cancel" }).className).toContain("max-sm:min-h-11")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.pointerDown(screen.getByLabelText("Prompt"))
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "Handwritten reply" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(screen.getByText("Handwritten reply")).toBeTruthy()
  })
})
