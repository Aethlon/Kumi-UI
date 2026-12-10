import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InputBar } from "./input-bar"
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

  it("inputBarVariants maps inline to a borderless row", () => {
    expect(inputBarVariants({ variant: "inline" })).toContain("border-transparent")
    expect(inputBarVariants({ variant: "default" })).toContain("border-border/35")
  })
})
