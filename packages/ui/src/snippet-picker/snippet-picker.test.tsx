import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SnippetPicker } from "./snippet-picker"
import Example from "./examples/snippet-picker"

describe("SnippetPicker", () => {
  it("renders snippets as a radiogroup with a preview", () => {
    render(<SnippetPicker label="Reusable code" />)
    expect(screen.getByText("Reusable code")).toBeTruthy()
    expect(screen.getByRole("radiogroup", { name: "Reusable code" })).toBeTruthy()
    expect(screen.getByRole("radio", { name: /fetch with typing/i }).getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText(/preview · ts/i)).toBeTruthy()
  })

  it("selects by search and inserts into the draft", () => {
    const onDraftValueChange = vi.fn()
    const onSnippetInsert = vi.fn()
    render(<SnippetPicker onDraftValueChange={onDraftValueChange} onSnippetInsert={onSnippetInsert} />)
    fireEvent.change(screen.getByLabelText("Search snippets"), { target: { value: "sql" } })
    fireEvent.click(screen.getByRole("radio", { name: /paginated query/i }))
    fireEvent.click(screen.getByRole("button", { name: /insert snippet/i }))
    expect(onDraftValueChange).toHaveBeenCalledWith(expect.stringContaining("SELECT * FROM items"))
    expect(onSnippetInsert).toHaveBeenCalledWith(expect.objectContaining({ id: "sql" }))
  })

  it("shows an empty state when nothing matches", () => {
    render(<SnippetPicker />)
    fireEvent.change(screen.getByLabelText("Search snippets"), { target: { value: "zzzz" } })
    expect(screen.getByText(/No snippets match/)).toBeTruthy()
  })

  it("pops the check on selection and swaps the preview", () => {
    render(<SnippetPicker />)
    fireEvent.click(screen.getByRole("radio", { name: /debounce helper/i }))
    const selected = screen.getByRole("radio", { name: /debounce helper/i })
    expect(selected.getAttribute("aria-checked")).toBe("true")
    expect(selected.querySelector(".s02-check-pop")).toBeTruthy()
    expect(selected.className).toContain("active:scale-[0.98]")
    expect(selected.className).toContain("max-sm:min-h-11")
    expect(screen.getByText(/preview · ts/i)).toBeTruthy()
  })

  it("confirms a copy with a printed word and an emerald indicator", async () => {
    render(<SnippetPicker />)
    fireEvent.click(screen.getByRole("button", { name: "Copy" }))
    const copied = await screen.findByRole("button", { name: "Copied" })
    expect(copied).toBeTruthy()
    expect(screen.getByText("COPIED")).toBeTruthy()
    expect(document.querySelector(".bg-rx-emerald")).toBeTruthy()
    fireEvent.click(screen.getByRole("radio", { name: /paginated query/i }))
    await waitFor(() => expect(screen.getByRole("button", { name: "Copy" })).toBeTruthy())
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.pointerDown(screen.getAllByLabelText("Search snippets")[0])
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
