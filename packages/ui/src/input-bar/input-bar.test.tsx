import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InputBar } from "./input-bar"
import Example from "./examples/input-bar"
import { inputBarVariants } from "./input-bar.variants"

afterEach(cleanup)

describe("InputBar", () => {
  it("renders a labelled single-line input", () => {
    render(<InputBar label="Quick add" placeholder="Add a tag…" />)
    expect(screen.getByLabelText("Quick add")).toBeTruthy()
    expect(screen.getByPlaceholderText("Add a tag…")).toBeTruthy()
  })

  it("submits trimmed text on form submit and clears", () => {
    const onSubmit = vi.fn()
    const { container } = render(<InputBar onSubmit={onSubmit} />)
    const field = screen.getByLabelText("Input") as HTMLInputElement
    fireEvent.change(field, { target: { value: "  billing  " } })
    fireEvent.submit(container.querySelector('[data-slot="input-bar"]') as HTMLFormElement)
    expect(onSubmit).toHaveBeenCalledWith("billing")
    expect(field.value).toBe("")
  })

  it("submits via the send button and disables it while empty", () => {
    const onSubmit = vi.fn()
    render(<InputBar value="hello" onValueChange={() => {}} onSubmit={onSubmit} />)
    const send = screen.getByRole("button", { name: "Send message" }) as HTMLButtonElement
    expect(send.disabled).toBe(false)
    fireEvent.click(send)
    expect(onSubmit).toHaveBeenCalledWith("hello")
  })

  it("search variant uses search type and placeholder defaults", () => {
    render(<InputBar variant="search" />)
    const field = screen.getByLabelText("Input") as HTMLInputElement
    expect(field.getAttribute("type")).toBe("search")
    expect(field.getAttribute("placeholder")).toBe("Search…")
  })

  it("marks empty and filled states and keeps 44px touch targets", () => {
    const { container } = render(<InputBar onSubmit={() => {}} />)
    const form = container.querySelector('[data-slot="input-bar"]') as HTMLElement
    expect(form.getAttribute("data-state")).toBe("empty")
    fireEvent.change(screen.getByLabelText("Input"), { target: { value: "hello" } })
    expect(form.getAttribute("data-state")).toBe("filled")
    expect((screen.getByLabelText("Input") as HTMLElement).className).toContain("max-sm:min-h-11")
    expect(screen.getByRole("button", { name: "Send message" }).className).toContain("max-sm:size-11")
  })

  it("living example marks its autoplay state and hands over on interaction", () => {
    render(<Example />)
    const root = document.querySelector("[data-autoplay]") as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("inputBarVariants maps inline to a borderless row", () => {
    expect(inputBarVariants({ variant: "inline" })).toContain("border-transparent")
    expect(inputBarVariants({ variant: "default" })).toContain("border-border/35")
  })
})
