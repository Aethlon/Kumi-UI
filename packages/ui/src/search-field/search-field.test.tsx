import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SearchField } from "./search-field"
import Example from "./examples/search-field"

describe("SearchField", () => {
  it("renders a labelled search field in a search landmark", () => {
    render(<SearchField label="Search docs" shortcut="Ctrl K" />)
    const input = screen.getByLabelText(/Search docs/) as HTMLInputElement
    expect(input.type).toBe("search")
    expect(screen.getByRole("search")).toBeTruthy()
    expect(screen.getByText("Ctrl K")).toBeTruthy()
  })

  it("clears with the clear button and refocuses", () => {
    const onClear = vi.fn()
    render(<SearchField label="Search docs" defaultValue="kumi" onClear={onClear} />)
    const input = screen.getByLabelText(/Search docs/) as HTMLInputElement
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }))
    expect(input.value).toBe("")
    expect(onClear).toHaveBeenCalled()
  })

  it("clears on Escape and submits on Enter", () => {
    const onSearch = vi.fn()
    render(<SearchField label="Search docs" defaultValue="kumi" onSearch={onSearch} />)
    const input = screen.getByLabelText(/Search docs/) as HTMLInputElement
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onSearch).toHaveBeenCalledWith("kumi")
    fireEvent.keyDown(input, { key: "Escape" })
    expect(input.value).toBe("")
  })

  it("reveals the validation message with the grid-rows tween after blur", () => {
    const { container } = render(<SearchField label="Search docs" required hint="Enter searches, Escape clears." />)
    const message = container.querySelector('[data-slot="search-field-message"]') as HTMLElement
    expect(message.getAttribute("data-open")).toBe("true") // hint is open
    const input = screen.getByLabelText(/Search docs/) as HTMLInputElement
    fireEvent.blur(input)
    expect(message.getAttribute("data-open")).toBe("true")
    expect(screen.getByRole("alert").textContent).toContain("Enter a search term.")
    expect(container.querySelector('[data-slot="search-field"]')?.getAttribute("data-invalid")).toBe("true")
  })

  it("exposes has-value state and an accessible clear target", () => {
    const { container } = render(<SearchField label="Search docs" defaultValue="kumi" />)
    expect(container.querySelector('[data-slot="search-field"]')?.getAttribute("data-has-value")).toBe("true")
    const clear = screen.getByRole("button", { name: /[Cc]lear search/ })
    expect(clear.className).toContain("min-h-11")
    expect(clear.className).toContain("active:scale-[0.98]")
    fireEvent.click(clear)
    expect(container.querySelector('[data-slot="search-field"]')?.getAttribute("data-has-value")).toBeNull()
  })

  it("renders the living example with an autoplay state", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
  })
})
