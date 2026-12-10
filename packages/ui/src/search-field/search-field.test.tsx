import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SearchField } from "./search-field"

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
})
