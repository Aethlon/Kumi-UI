import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CommandComposer } from "./command-composer"

describe("CommandComposer", () => {
  it("renders search, command list, and labelled draft", () => {
    render(<CommandComposer label="Rewrite" />)
    expect(screen.getByText("Rewrite")).toBeTruthy()
    expect(screen.getByLabelText("Search commands")).toBeTruthy()
    expect(screen.getByLabelText("Draft")).toBeTruthy()
    expect(screen.getByRole("option", { name: /summarize/i })).toBeTruthy()
  })

  it("appends the picked command and tracks it as recent", () => {
    const onValueChange = vi.fn()
    render(<CommandComposer defaultValue="Long paragraph" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Search commands"), { target: { value: "summ" } })
    fireEvent.click(screen.getByRole("option", { name: /summarize/i }))
    expect(onValueChange).toHaveBeenCalledWith("Long paragraph /summarize ")
    expect(screen.getAllByText("/summarize").length).toBeGreaterThan(1)
  })

  it("picks the active command with Enter after arrowing", () => {
    const onCommandSelect = vi.fn()
    render(<CommandComposer onCommandSelect={onCommandSelect} />)
    const search = screen.getByLabelText("Search commands")
    fireEvent.keyDown(search, { key: "ArrowDown" })
    fireEvent.keyDown(search, { key: "Enter" })
    expect(onCommandSelect).toHaveBeenCalledWith(expect.objectContaining({ label: "bulletize" }))
  })

  it("clears the filter with Escape and keeps the list contained", () => {
    render(<CommandComposer />)
    const search = screen.getByLabelText("Search commands") as HTMLInputElement
    fireEvent.change(search, { target: { value: "summ" } })
    expect(screen.getAllByRole("option").length).toBe(1)

    fireEvent.keyDown(search, { key: "Escape" })
    expect(search.value).toBe("")
    expect(screen.getAllByRole("option").length).toBeGreaterThan(1)

    const list = screen.getByRole("listbox")
    expect(list.className).toContain("overscroll-contain")
    expect(list.className).toContain("s02-list-in")
    expect(screen.getAllByRole("option")[0]?.className).toContain("active:scale-[0.98]")
  })
})
