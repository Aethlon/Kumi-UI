import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SlugInput } from "./slug-input"
import Example from "./examples/slug-input"

describe("SlugInput", () => {
  it("slugifies the source until edited manually", () => {
    render(<SlugInput label="Page slug" source="Hello World!" />)
    const input = screen.getByLabelText(/Page slug/) as HTMLInputElement
    expect(input.value).toBe("hello-world")
    expect(input.className).toContain("font-dotmatrix")
  })

  it("slugifies typed text and reports the slug", () => {
    const onValueChange = vi.fn()
    render(<SlugInput label="Page slug" onValueChange={onValueChange} />)
    const input = screen.getByLabelText(/Page slug/) as HTMLInputElement
    fireEvent.change(input, { target: { value: "My New Post!! 2026" } })
    expect(input.value).toBe("my-new-post-2026")
    expect(onValueChange).toHaveBeenCalledWith("my-new-post-2026")
  })

  it("shows the length readout and preserves a prefix", () => {
    const { container } = render(<SlugInput label="Page slug" prefix="/blog/" defaultValue="hello-world" />)
    expect(container.textContent).toContain("/blog/")
    expect(container.textContent).toContain("11/60")
  })

  it("flags an empty required slug after blur", () => {
    render(<SlugInput label="Page slug" required />)
    const input = screen.getByLabelText(/Page slug/)
    fireEvent.blur(input)
    expect(screen.getByRole("alert").textContent).toContain("slug")
  })

  it("exposes valid state with a check indicator next to the printed readout", () => {
    const { container } = render(<SlugInput label="Page slug" defaultValue="hello-world" />)
    const root = container.querySelector('[data-slot="slug-input"]') as HTMLElement
    expect(root.getAttribute("data-valid")).toBe("true")
    expect(screen.getByText("Slug is valid")).toBeTruthy()
    expect(container.textContent).toContain("11/60")
  })

  it("reveals the error through the grid-rows message container", () => {
    const { container } = render(<SlugInput label="Page slug" required />)
    const message = container.querySelector('[data-slot="slug-input-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBeNull()
    fireEvent.blur(screen.getByLabelText(/Page slug/))
    expect(message.getAttribute("data-open")).toBe("true")
  })

  it("renders the living example with an autoplay state", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
  })
})
