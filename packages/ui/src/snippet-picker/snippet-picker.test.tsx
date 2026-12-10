import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SnippetPicker } from "./snippet-picker"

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
})
